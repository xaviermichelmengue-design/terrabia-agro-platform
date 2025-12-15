// Menu mobile toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });

    // Fermer le menu en cliquant sur un lien
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
}

// Animation au défilement
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observer les éléments à animer
document.querySelectorAll('.feature-card, .step').forEach(el => {
    observer.observe(el);
});

// ============ FONCTIONS D'AUTHENTIFICATION ET DE NAVIGATION ============

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    // Récupérer le rôle depuis l'URL
    const urlParams = new URLSearchParams(window.location.search);
    const role = urlParams.get('role');
    
    if (role) {
        console.log(`Rôle détecté: ${role}`);
        // Stocker le rôle sélectionné
        localStorage.setItem('selectedRole', role);
    }
    
    // Smooth scroll pour les ancres
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Vérifier si l'utilisateur est connecté et mettre à jour la navigation
    updateNavigationBasedOnAuth();
    
    // Ajouter la gestion du bouton de déconnexion
    setupLogoutButton();
    
    // Protéger les pages qui nécessitent une connexion
    protectPageBasedOnRole();
    
    // Pré-remplir les formulaires de login avec le rôle
    prefillLoginForms();
});

// Mettre à jour la navigation en fonction de l'état d'authentification
function updateNavigationBasedOnAuth() {
    const currentUser = getCurrentUserFromStorage();
    const loginButtons = document.querySelectorAll('a[href*="login"], .btn-login');
    const registerButtons = document.querySelectorAll('a[href*="register"], .btn-register');
    const dashboardLinks = document.querySelectorAll('.dashboard-link');
    
    if (currentUser) {
        // Utilisateur connecté
        console.log('Utilisateur connecté:', currentUser.role);
        
        // Mettre à jour les boutons de connexion
        loginButtons.forEach(button => {
            const dashboardUrl = getDashboardUrl(currentUser.role);
            button.innerHTML = `<i class="fas fa-tachometer-alt"></i> Tableau de bord`;
            button.href = dashboardUrl;
            button.classList.remove('btn-outline');
            button.classList.add('btn-primary');
        });
        
        // Masquer les boutons d'inscription
        registerButtons.forEach(button => {
            button.style.display = 'none';
        });
        
        // Afficher les liens de déconnexion
        const logoutButtons = document.querySelectorAll('.logout-btn');
        logoutButtons.forEach(button => {
            button.style.display = 'block';
        });
        
        // Ajouter le nom de l'utilisateur dans la navigation si possible
        const userName = currentUser.contactName || currentUser.fullName || currentUser.farmName;
        if (userName) {
            const userGreeting = document.createElement('span');
            userGreeting.className = 'user-greeting';
            userGreeting.innerHTML = `<i class="fas fa-user-circle"></i> ${userName}`;
            userGreeting.style.marginRight = '15px';
            userGreeting.style.color = '#27AE60';
            userGreeting.style.fontWeight = '500';
            
            const navMenu = document.getElementById('navMenu');
            if (navMenu) {
                const firstNavLink = navMenu.querySelector('.nav-link');
                if (firstNavLink) {
                    navMenu.insertBefore(userGreeting, firstNavLink);
                }
            }
        }
    } else {
        // Utilisateur non connecté
        console.log('Utilisateur non connecté');
        
        // Masquer les liens de déconnexion
        const logoutButtons = document.querySelectorAll('.logout-btn');
        logoutButtons.forEach(button => {
            button.style.display = 'none';
        });
    }
}

// Récupérer l'utilisateur courant depuis le localStorage
function getCurrentUserFromStorage() {
    try {
        const userJson = localStorage.getItem('currentUser');
        return userJson ? JSON.parse(userJson) : null;
    } catch (e) {
        console.error('Erreur lors de la lecture de currentUser:', e);
        return null;
    }
}

// Obtenir l'URL du tableau de bord en fonction du rôle
function getDashboardUrl(role) {
    switch(role) {
        case 'farmer':
            return 'farmer-dashboard.html';
        case 'customer':
            return 'marketplace.html';
        case 'delivery':
            return 'order-tracking.html';
        case 'admin':
            return 'admin-dashboard.html';
        default:
            return 'index.html';
    }
}

// Configurer le bouton de déconnexion
function setupLogoutButton() {
    const logoutButtons = document.querySelectorAll('.logout-btn');
    
    logoutButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            logoutUser();
        });
    });
    
    // Créer un bouton de déconnexion si nécessaire
    const navMenu = document.getElementById('navMenu');
    if (navMenu && !document.querySelector('.logout-btn')) {
        const logoutBtn = document.createElement('a');
        logoutBtn.href = '#';
        logoutBtn.className = 'btn btn-outline logout-btn';
        logoutBtn.innerHTML = '<i class="fas fa-sign-out-alt"></i> Déconnexion';
        logoutBtn.style.display = 'none';
        navMenu.appendChild(logoutBtn);
        
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            logoutUser();
        });
    }
}

// Déconnecter l'utilisateur
function logoutUser() {
    const currentUser = getCurrentUserFromStorage();
    
    if (currentUser) {
        console.log('Déconnexion de:', currentUser.email);
        
        // Ajouter à l'historique des sessions
        const sessions = JSON.parse(localStorage.getItem('terrabiaSessions') || '[]');
        sessions.push({
            userId: currentUser.id,
            action: 'logout',
            timestamp: new Date().toISOString(),
            role: currentUser.role
        });
        localStorage.setItem('terrabiaSessions', JSON.stringify(sessions));
    }
    
    // Supprimer l'utilisateur courant
    localStorage.removeItem('currentUser');
    
    // Rediriger vers la page d'accueil
    window.location.href = 'index.html';
}

// Protéger les pages en fonction du rôle
function protectPageBasedOnRole() {
    const currentPage = window.location.pathname.split('/').pop();
    const protectedPages = {
        'farmer-dashboard.html': 'farmer',
        'admin-dashboard.html': 'admin',
        'farmer-profile.html': 'farmer',
        'admin-profile.html': 'admin',
        'admin-messages.html': 'admin',
        'admin-notifications.html': 'admin'
    };
    
    if (protectedPages[currentPage]) {
        const requiredRole = protectedPages[currentPage];
        const currentUser = getCurrentUserFromStorage();
        
        if (!currentUser) {
            // Non connecté, rediriger vers la page de connexion avec le rôle
            window.location.href = `login.html?role=${requiredRole}`;
            return;
        }
        
        if (currentUser.role !== requiredRole) {
            // Mauvais rôle, rediriger vers la page d'accueil
            alert(`Accès non autorisé. Cette page est réservée aux ${requiredRole}s.`);
            window.location.href = 'index.html';
            return;
        }
        
        // Afficher des informations spécifiques au rôle
        displayRoleSpecificContent(currentUser.role, currentUser);
    }
}

// Afficher du contenu spécifique au rôle
function displayRoleSpecificContent(role, user) {
    const pageTitle = document.querySelector('h1, .page-title');
    const welcomeMessage = document.querySelector('.welcome-message, .user-info');
    
    if (pageTitle && welcomeMessage) {
        let roleText = '';
        let userName = '';
        
        switch(role) {
            case 'farmer':
                roleText = 'Agriculteur';
                userName = user.farmName || user.contactName || 'Agriculteur';
                break;
            case 'customer':
                roleText = 'Client';
                userName = user.fullName || 'Client';
                break;
            case 'delivery':
                roleText = 'Livreur';
                userName = user.fullName || 'Livreur';
                break;
            case 'admin':
                roleText = 'Administrateur';
                userName = 'Administrateur';
                break;
        }
        
        welcomeMessage.textContent = `Bienvenue, ${userName} !`;
        pageTitle.textContent = `Tableau de bord ${roleText}`;
    }
}

// Pré-remplir les formulaires de login avec le rôle
function prefillLoginForms() {
    const loginForms = document.querySelectorAll('form[action*="login"], #loginForm');
    const roleInputs = document.querySelectorAll('input[name="role"], #userRole');
    
    // Récupérer le rôle depuis l'URL ou localStorage
    const urlParams = new URLSearchParams(window.location.search);
    const urlRole = urlParams.get('role');
    const storedRole = localStorage.getItem('selectedRole');
    const role = urlRole || storedRole;
    
    if (role && roleInputs.length > 0) {
        roleInputs.forEach(input => {
            input.value = role;
        });
    }
    
    // Ajouter un indicateur visuel du rôle dans les formulaires de login
    if (role && loginForms.length > 0) {
        const roleDisplay = document.createElement('div');
        roleDisplay.className = 'role-indicator';
        roleDisplay.style.padding = '10px';
        roleDisplay.style.marginBottom = '20px';
        roleDisplay.style.borderRadius = '5px';
        roleDisplay.style.backgroundColor = getRoleColor(role);
        roleDisplay.style.color = 'white';
        roleDisplay.style.textAlign = 'center';
        roleDisplay.style.fontWeight = '500';
        
        const roleText = getRoleDisplayName(role);
        roleDisplay.innerHTML = `<i class="fas ${getRoleIcon(role)}"></i> Connexion en tant que ${roleText}`;
        
        loginForms.forEach(form => {
            if (!form.querySelector('.role-indicator')) {
                form.insertBefore(roleDisplay, form.firstChild);
            }
        });
    }
}

// Obtenir la couleur associée à un rôle
function getRoleColor(role) {
    const colors = {
        'farmer': '#27AE60',
        'customer': '#2D9CDB',
        'delivery': '#F2994A',
        'admin': '#9B51E0'
    };
    return colors[role] || '#666666';
}

// Obtenir le nom d'affichage d'un rôle
function getRoleDisplayName(role) {
    const names = {
        'farmer': 'Agriculteur',
        'customer': 'Client',
        'delivery': 'Livreur',
        'admin': 'Administrateur'
    };
    return names[role] || 'Utilisateur';
}

// Obtenir l'icône associée à un rôle
function getRoleIcon(role) {
    const icons = {
        'farmer': 'fa-tractor',
        'customer': 'fa-shopping-basket',
        'delivery': 'fa-truck',
        'admin': 'fa-user-shield'
    };
    return icons[role] || 'fa-user';
}

// Validation de formulaire basique
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return true;
    
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#EB5757';
            isValid = false;
        } else {
            input.style.borderColor = '';
        }
    });
    
    return isValid;
}

// Fonction pour valider les emails
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Fonction pour valider les téléphones camerounais
function validateCameroonPhone(phone) {
    const cleaned = phone.replace(/\s+/g, '');
    const re = /^\+237[679]\d{8}$/;
    return re.test(cleaned);
}

// Fonction pour afficher les messages de succès/erreur
function showMessage(type, message, duration = 5000) {
    // Créer l'élément du message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
        <button class="message-close"><i class="fas fa-times"></i></button>
    `;
    
    // Styles
    messageDiv.style.position = 'fixed';
    messageDiv.style.top = '20px';
    messageDiv.style.right = '20px';
    messageDiv.style.padding = '15px 20px';
    messageDiv.style.borderRadius = '5px';
    messageDiv.style.color = 'white';
    messageDiv.style.zIndex = '10000';
    messageDiv.style.display = 'flex';
    messageDiv.style.alignItems = 'center';
    messageDiv.style.gap = '10px';
    messageDiv.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    messageDiv.style.minWidth = '300px';
    messageDiv.style.maxWidth = '500px';
    messageDiv.style.animation = 'slideIn 0.3s ease';
    
    if (type === 'success') {
        messageDiv.style.backgroundColor = '#27AE60';
        messageDiv.style.borderLeft = '4px solid #219653';
    } else {
        messageDiv.style.backgroundColor = '#EB5757';
        messageDiv.style.borderLeft = '4px solid #C0392B';
    }
    
    // Ajouter l'animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        .message-close {
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            margin-left: auto;
            font-size: 14px;
            opacity: 0.8;
        }
        .message-close:hover {
            opacity: 1;
        }
    `;
    document.head.appendChild(style);
    
    // Bouton de fermeture
    const closeBtn = messageDiv.querySelector('.message-close');
    closeBtn.addEventListener('click', () => {
        messageDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 300);
    });
    
    // Ajouter au document
    document.body.appendChild(messageDiv);
    
    // Supprimer automatiquement après la durée
    if (duration > 0) {
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => {
                    if (messageDiv.parentNode) {
                        messageDiv.parentNode.removeChild(messageDiv);
                    }
                }, 300);
            }
        }, duration);
    }
    
    return messageDiv;
}

// Fonction pour charger les données utilisateur
function loadUserData() {
    const currentUser = getCurrentUserFromStorage();
    if (!currentUser) return null;
    
    // Charger les données complètes depuis la base de données
    try {
        const users = JSON.parse(localStorage.getItem('terrabiaUsers') || '[]');
        const user = users.find(u => u.id === currentUser.id);
        return user || currentUser;
    } catch (e) {
        console.error('Erreur lors du chargement des données utilisateur:', e);
        return currentUser;
    }
}

// Exemple de fonction pour changer de langue
function switchLanguage(lang) {
    console.log(`Changement de langue vers: ${lang}`);
    // Ici, vous implémenteriez la logique de changement de langue
    // Par exemple, charger un fichier de traduction ou changer les textes dynamiquement
}

// Exposer certaines fonctions globalement
window.validateForm = validateForm;
window.showMessage = showMessage;
window.logoutUser = logoutUser;
window.validateEmail = validateEmail;
window.validateCameroonPhone = validateCameroonPhone;
// Modifiez getDashboardUrl pour les clients
// case 'customer': return 'buyer-dashboard.html';

// Modifiez getDashboardUrl pour les livreurs
// case 'delivery': return 'delivery-dashboard.html';
