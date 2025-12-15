// Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Sample products data (in a real app, this would come from an API)
    const products = [
        {
            id: 1,
            name: "Fresh tomatoes",
            category: "Vegetables",
            price: "2500 FCFA/",
            stock: 50,
            unit: "kg",
            icon: "fas fa-carrot"
        },
        {
            id: 2,
            name: "Plantain bananas",
            category: "Fruits",
            price: "800 FCFA/",
            stock: 15,
            unit: "kg",
            icon: "fas fa-apple-alt"
        },
        {
            id: 3,
            name: "Organic lettuce",
            category: "Vegetables",
            price: "1000 FCFA/",
            stock: 6,
            unit: "pieces",
            icon: "fas fa-leaf"
        },
        {
            id: 4,
            name: "Mangoes",
            category: "Fruits",
            price: "1500 FCFA/",
            stock: 50,
            unit: "kg",
            icon: "fas fa-apple-alt"
        }
    ];

    // DOM Elements
    const productsGrid = document.getElementById('productsGrid');
    const addProductBtn = document.getElementById('addProductBtn');
    const productModal = document.getElementById('productModal');
    const closeModal = document.querySelector('.close-modal');
    const productForm = document.getElementById('productForm');
    const modalTitle = document.getElementById('modalTitle');

    // Current editing product
    let editingProductId = null;

    // Load products
    function loadProducts() {
        productsGrid.innerHTML = '';
        
        products.forEach(product => {
            const productCard = createProductCard(product);
            productsGrid.appendChild(productCard);
        });
    }

    // Create product card element
    function createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.dataset.id = product.id;
        
        card.innerHTML = `
            <div class="product-image">
                <i class="${product.icon}"></i>
                <span class="product-badge">${product.category}</span>
            </div>
            <div class="product-details">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-category">
                    <i class="fas fa-tag"></i> ${product.category}
                </p>
                <p class="product-price">${product.price}</p>
                <p class="product-stock">
                    <i class="fas fa-box"></i> Stock: ${product.stock} ${product.unit}
                </p>
                <div class="product-actions">
                    <button class="btn-edit" onclick="editProduct(${product.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn-delete" onclick="deleteProduct(${product.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        `;
        
        return card;
    }

    // Add Product Button Click
    addProductBtn.addEventListener('click', function() {
        editingProductId = null;
        modalTitle.textContent = 'Add New Product';
        productForm.reset();
        productModal.style.display = 'flex';
    });

    // Close Modal
    closeModal.addEventListener('click', function() {
        productModal.style.display = 'none';
    });

    // Close modal when clicking outside
    productModal.addEventListener('click', function(e) {
        if (e.target === productModal) {
            productModal.style.display = 'none';
        }
    });

    // Form Submit
    productForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(productForm);
        const productData = {
            id: editingProductId || products.length + 1,
            name: formData.get('productName'),
            category: formData.get('category'),
            price: formData.get('price'),
            stock: parseInt(formData.get('stock')),
            unit: formData.get('unit'),
            icon: formData.get('category') === 'Fruits' ? 'fas fa-apple-alt' : 'fas fa-carrot'
        };
        
        if (editingProductId) {
            // Update existing product
            const index = products.findIndex(p => p.id === editingProductId);
            if (index !== -1) {
                products[index] = productData;
            }
        } else {
            // Add new product
            products.push(productData);
        }
        
        loadProducts();
        productModal.style.display = 'none';
        
        // Show success message
        showNotification(
            editingProductId ? 'Product updated successfully!' : 'Product added successfully!',
            'success'
        );
    });

    // Edit Product (needs to be global for onclick)
    window.editProduct = function(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;
        
        editingProductId = productId;
        modalTitle.textContent = 'Edit Product';
        
        // Fill form with product data
        document.getElementById('productName').value = product.name;
        document.getElementById('category').value = product.category;
        document.getElementById('price').value = product.price;
        document.getElementById('stock').value = product.stock;
        document.getElementById('unit').value = product.unit;
        
        productModal.style.display = 'flex';
    };

    // Delete Product (needs to be global for onclick)
    window.deleteProduct = function(productId) {
        if (confirm('Are you sure you want to delete this product?')) {
            const index = products.findIndex(p => p.id === productId);
            if (index !== -1) {
                products.splice(index, 1);
                loadProducts();
                showNotification('Product deleted successfully!', 'success');
            }
        }
    };

    // Show notification
    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="close-notification">&times;</button>
        `;
        
        // Add to body
        document.body.appendChild(notification);
        
        // Show with animation
        setTimeout(() => notification.classList.add('show'), 100);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 5000);
        
        // Close button
        notification.querySelector('.close-notification').addEventListener('click', function() {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        });
    }

    // Add CSS for notifications
    const notificationStyles = document.createElement('style');
    notificationStyles.textContent = `
        .notification {
            position: fixed;
            top: 100px;
            right: 20px;
            background: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.15);
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
            min-width: 300px;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            z-index: 3000;
        }
        
        .notification.show {
            transform: translateX(0);
        }
        
        .notification.success {
            border-left: 4px solid #2e7d32;
        }
        
        .close-notification {
            background: none;
            border: none;
            font-size: 1.2rem;
            cursor: pointer;
            color: #666;
        }
    `;
    document.head.appendChild(notificationStyles);

    // Initialize dashboard
    loadProducts();
    
    // Logout button functionality
    const logoutBtn = document.querySelector('.btn-logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to logout?')) {
                // Redirect to login page
                window.location.href = 'login.html';
            }
        });
    }
});

// Orders Management
function initializeOrdersSection() {
    // Sample orders data
    const orders = [
        {
            id: "CMD0021",
            date: "2025-11-25",
            customer: {
                name: "Merge Ngoroo",
                phone: "+237 6 12 34 59 78",
                address: "Details, Bonsberi"
            },
            items: [
                { name: "Fresh tomatoes", price: "500 FCFA" },
                { name: "Plantain bananas", price: "800 FCFA" }
            ],
            total: "1300 FCFA",
            status: "pending",
            deliveryAgency: "FastDelivery Co."
        },
        {
            id: "CMD0020",
            date: "2025-11-24",
            customer: {
                name: "Paul Kamjas",
                phone: "+237 6 18 76 54 32",
                address: "Yasuoka, Eisaka"
            },
            items: [
                { name: "Fresh tomatoes", price: "500 FCFA" }
            ],
            total: "500 FCFA",
            status: "confirmed",
            deliveryAgency: "QuickShip Express"
        },
        {
            id: "CMD0019",
            date: "2025-11-23",
            customer: {
                name: "Santha Foiso",
                phone: "+237 6 11 22 33 44",
                address: "Details, Alwa"
            },
            items: [
                { name: "Fresh tomatoes", price: "500 FCFA" },
                { name: "Plantain bananas", price: "800 FCFA" },
                { name: "Mangoes", price: "1500 FCFA" }
            ],
            total: "2800 FCFA",
            status: "delivered",
            deliveryAgency: "EcoDeliver"
        }
    ];

    // DOM Elements for orders
    const ordersList = document.getElementById('ordersList');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const statsOrders = document.getElementById('statsOrders');
    const statsRevenue = document.getElementById('statsRevenue');
    const statsPending = document.getElementById('statsPending');
    const statsCustomers = document.getElementById('statsCustomers');

    // Load orders
    function loadOrders(filter = 'all') {
        ordersList.innerHTML = '';
        
        const filteredOrders = filter === 'all' 
            ? orders 
            : orders.filter(order => order.status === filter);
        
        if (filteredOrders.length === 0) {
            ordersList.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-clipboard-list"></i>
                    <h3>No orders found</h3>
                    <p>You don't have any ${filter !== 'all' ? filter : ''} orders at the moment.</p>
                </div>
            `;
            return;
        }
        
        filteredOrders.forEach(order => {
            const orderCard = createOrderCard(order);
            ordersList.appendChild(orderCard);
        });
        
        updateStats();
    }

    // Create order card
    function createOrderCard(order) {
        const card = document.createElement('div');
        card.className = 'order-card';
        
        const statusClass = `status-${order.status}`;
        
        card.innerHTML = `
            <div class="order-header">
                <div class="order-info">
                    <span class="order-id">Order #${order.id}</span>
                    <span class="order-date">${formatDate(order.date)}</span>
                </div>
                <span class="order-status ${statusClass}">${order.status.toUpperCase()}</span>
            </div>
            
            <div class="order-body">
                <div class="customer-info">
                    <h3 class="customer-name">${order.customer.name}</h3>
                    <p class="customer-phone">
                        <i class="fas fa-phone"></i> ${order.customer.phone}
                    </p>
                    <p class="customer-address">
                        <i class="fas fa-map-marker-alt"></i> ${order.customer.address}
                    </p>
                </div>
                
                <div class="order-items">
                    <h4>Ordered items:</h4>
                    <div class="items-list">
                        ${order.items.map(item => `
                            <div class="item-row">
                                <span class="item-name">${item.name}</span>
                                <span class="item-price">${item.price}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="order-total">
                    <span class="total-label">Total</span>
                    <span class="total-amount">${order.total}</span>
                </div>
                
                <div class="order-actions">
                    ${order.status === 'pending' ? `
                        <button class="btn-confirm" onclick="confirmOrder('${order.id}')">
                            <i class="fas fa-check"></i> Confirm Order
                        </button>
                    ` : ''}
                    
                    ${order.status === 'confirmed' ? `
                        <button class="btn-mark-delivered" onclick="markAsDelivered('${order.id}')">
                            <i class="fas fa-truck"></i> Mark as Delivered
                        </button>
                    ` : ''}
                    
                    <button class="btn-contact" onclick="contactDelivery('${order.id}')">
                        <i class="fas fa-phone"></i> Contact Delivery
                    </button>
                </div>
            </div>
        `;
        
        return card;
    }

    // Update statistics
    function updateStats() {
        const totalOrders = orders.length;
        const pendingOrders = orders.filter(o => o.status === 'pending').length;
        const confirmedOrders = orders.filter(o => o.status === 'confirmed').length;
        const deliveredOrders = orders.filter(o => o.status === 'delivered').length;
        
        // Calculate total revenue (simplified - in real app would sum actual amounts)
        const totalRevenue = orders.reduce((sum, order) => {
            const amount = parseInt(order.total.replace(/[^0-9]/g, ''));
            return sum + (isNaN(amount) ? 0 : amount);
        }, 0);
        
        // Count unique customers
        const uniqueCustomers = new Set(orders.map(order => order.customer.name)).size;
        
        if (statsOrders) statsOrders.textContent = totalOrders;
        if (statsRevenue) statsRevenue.textContent = `${totalRevenue.toLocaleString()} FCFA`;
        if (statsPending) statsPending.textContent = pendingOrders;
        if (statsCustomers) statsCustomers.textContent = uniqueCustomers;
    }

    // Format date
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Load orders with selected filter
            const filter = this.dataset.filter;
            loadOrders(filter);
        });
    });

    // Order actions (global functions)
    window.confirmOrder = function(orderId) {
        if (confirm('Confirm this order?')) {
            const order = orders.find(o => o.id === orderId);
            if (order) {
                order.status = 'confirmed';
                loadOrders();
                showNotification('Order confirmed successfully!', 'success');
            }
        }
    };

    window.markAsDelivered = function(orderId) {
        if (confirm('Mark this order as delivered?')) {
            const order = orders.find(o => o.id === orderId);
            if (order) {
                order.status = 'delivered';
                loadOrders();
                showNotification('Order marked as delivered!', 'success');
            }
        }
    };

    window.contactDelivery = function(orderId) {
        const order = orders.find(o => o.id === orderId);
        if (order) {
            alert(`Contact delivery agency: ${order.deliveryAgency}\nOrder: #${orderId}\nCustomer: ${order.customer.name}`);
            // In a real app, this might open a phone dialer or chat interface
        }
    };

    // Initialize orders section
    loadOrders();
}

// Tab Navigation
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.sidebar nav a');
    const sections = {
        'my-products': document.getElementById('productsSection'),
        'orders': document.getElementById('ordersSection'),
        'statistics': document.getElementById('statsSection'),
        'earnings': document.getElementById('earningsSection'),
        'settings': document.getElementById('settingsSection')
    };

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.parentElement.classList.remove('active'));
            
            // Add active class to clicked link
            this.parentElement.classList.add('active');
            
            // Get target section
            const target = this.getAttribute('href').replace('#', '');
            
            // Hide all sections
            Object.values(sections).forEach(section => {
                if (section) section.classList.remove('active');
            });
            
            // Show target section
            if (sections[target]) {
                sections[target].classList.add('active');
            }
            
            // Initialize specific section if needed
            if (target === 'orders') {
                initializeOrdersSection();
            }
        });
    });
}

// Main initialization
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all dashboard components
    initializeProducts();
    initializeNavigation();
    
    // Start with products section
    document.getElementById('productsSection').classList.add('active');
    
    // Initialize logout button
    const logoutBtn = document.querySelector('.btn-logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to logout?')) {
                window.location.href = 'login.html';
            }
        });
    }
});

// Rename the original initialization function
function initializeProducts() {
    // Original products initialization code from earlier
    // ... (all the products code from earlier) ...
}

// Ensure the rest of the products code is included here

// Delivery Contact Modal Functions
let currentDeliveryOrder = null;

function openDeliveryModal(orderId) {
    // Find the order
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    currentDeliveryOrder = order;
    
    // Update modal content
    document.getElementById('deliveryCompanyName').textContent = order.deliveryAgency;
    document.getElementById('deliveryOrderId').textContent = `#${order.id}`;
    document.getElementById('agencyPhone').textContent = generatePhoneNumber();
    document.getElementById('agencyEmail').textContent = generateEmail(order.deliveryAgency);
    document.getElementById('deliveryCustomer').textContent = order.customer.name;
    document.getElementById('deliveryAddress').textContent = order.customer.address;
    document.getElementById('deliveryItems').textContent = `${order.items.length} item(s)`;
    
    // Show modal
    document.getElementById('deliveryModal').style.display = 'flex';
    
    // Scroll to top
    document.querySelector('.delivery-modal-content').scrollTop = 0;
    
    // Update timeline based on order status
    updateDeliveryTimeline(order.status);
}

function closeDeliveryModal() {
    document.getElementById('deliveryModal').style.display = 'none';
    currentDeliveryOrder = null;
}

function callAgency() {
    if (currentDeliveryOrder) {
        const phoneNumber = document.getElementById('agencyPhone').textContent;
        alert(`Calling: ${phoneNumber}\nOrder: #${currentDeliveryOrder.id}\nCustomer: ${currentDeliveryOrder.customer.name}`);
        // In a real app, this would trigger the phone dialer:
        // window.location.href = `tel:${phoneNumber}`;
        
        // Log the call
        addChatMessage('system', `Call initiated to ${currentDeliveryOrder.deliveryAgency}`);
    }
}

function emailAgency() {
    if (currentDeliveryOrder) {
        const email = document.getElementById('agencyEmail').textContent;
        const subject = `Regarding Order #${currentDeliveryOrder.id} - ${currentDeliveryOrder.customer.name}`;
        const body = `Dear ${currentDeliveryOrder.deliveryAgency},\n\nRegarding order #${currentDeliveryOrder.id} for ${currentDeliveryOrder.customer.name}.\n\nBest regards,\nFarmer`;
        
        alert(`Email prepared for: ${email}\nSubject: ${subject}`);
        // In a real app, this would open the email client:
        // window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        
        // Log the email
        addChatMessage('system', `Email prepared for ${currentDeliveryOrder.deliveryAgency}`);
    }
}

function sendMessage() {
    const messageInput = document.getElementById('messageInput');
    const message = messageInput.value.trim();
    
    if (!message) {
        alert('Please enter a message');
        return;
    }
    
    if (currentDeliveryOrder) {
        // Add message to chat
        addChatMessage('sent', message);
        
        // Simulate agency response after 2 seconds
        setTimeout(() => {
            const responses = [
                "Thank you for your message. We'll update you on the delivery status.",
                "Message received. Our driver will contact the customer upon arrival.",
                "We've noted your message. The package is currently in transit.",
                "Thank you for the update. We'll adjust the delivery schedule accordingly."
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            addChatMessage('received', randomResponse);
        }, 2000);
        
        // Clear input
        messageInput.value = '';
        
        // Show notification
        showNotification('Message sent to delivery agency', 'success');
    }
}

function addChatMessage(type, content) {
    const chatContainer = document.getElementById('chatContainer');
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    
    messageDiv.innerHTML = `
        <div class="message-header">
            <span class="message-sender">${type === 'sent' ? 'You' : 'Express Delivery'}</span>
            <span class="message-time">${time}</span>
        </div>
        <div class="message-content">${content}</div>
    `;
    
    chatContainer.prepend(messageDiv);
    
    // Scroll to bottom
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function updateDeliveryTimeline(status) {
    const steps = document.querySelectorAll('.timeline-step');
    
    // Reset all steps
    steps.forEach(step => {
        const icon = step.querySelector('.step-icon');
        const label = step.querySelector('.step-label');
        
        icon.className = 'step-icon';
        label.classList.remove('active');
    });
    
    // Update based on status
    if (status === 'pending' || status === 'confirmed') {
        // Step 1: Completed
        const step1Icon = steps[0].querySelector('.step-icon');
        const step1Label = steps[0].querySelector('.step-label');
        step1Icon.classList.add('completed');
        step1Icon.innerHTML = '<i class="fas fa-check"></i>';
        
        // Step 2: Active
        const step2Icon = steps[1].querySelector('.step-icon');
        const step2Label = steps[1].querySelector('.step-label');
        step2Icon.classList.add('active');
        step2Label.classList.add('active');
        step2Icon.innerHTML = '<i class="fas fa-box"></i>';
    } else if (status === 'delivered') {
        // All steps completed
        steps.forEach((step, index) => {
            const icon = step.querySelector('.step-icon');
            const label = step.querySelector('.step-label');
            
            icon.classList.add('completed');
            icon.innerHTML = '<i class="fas fa-check"></i>';
            
            if (index === steps.length - 1) {
                label.classList.add('active');
            }
        });
    }
}

// Helper functions
function generatePhoneNumber() {
    // Generate a random Cameroonian phone number
    const prefixes = ['+237 2 20', '+237 6 50', '+237 6 51', '+237 6 52'];
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const suffix = Math.floor(100000 + Math.random() * 900000);
    return `${prefix} ${suffix.toString().slice(0, 2)} ${suffix.toString().slice(2, 4)} ${suffix.toString().slice(4, 6)}`;
}

function generateEmail(agencyName) {
    const domain = agencyName.toLowerCase().replace(/\s+/g, '') + '.cm';
    return `contact@${domain}`;
}

// Update the contactDelivery function to use the modal
window.contactDelivery = function(orderId) {
    openDeliveryModal(orderId);
};

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    const deliveryModal = document.getElementById('deliveryModal');
    if (e.target === deliveryModal) {
        closeDeliveryModal();
    }
});

// Handle Enter key in message input
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && e.ctrlKey) {
        sendMessage();
    }
});

// Update the contactDelivery function in the orders section
window.contactDelivery = function(orderId) {
    openDeliveryModal(orderId);
};

// Messages Management
function initializeMessagesSection() {
    // Sample conversations data
    const conversations = [
        {
            id: 1,
            type: 'delivery',
            partner: {
                name: "Express Delivery CM",
                icon: "fas fa-shipping-fast",
                color: "#2e7d32",
                info: "Order #CMD0021",
                phone: "+237 2 20 12 34 56",
                email: "contact@expressdelivery.cm"
            },
            lastMessage: "Your package has been picked up and is on its way",
            timestamp: "10:26",
            unread: 2,
            orderId: "CMD0021",
            messages: [
                {
                    id: 1,
                    type: "received",
                    content: "Hello! We'll be picking up order #CMD0021 in 30 minutes",
                    timestamp: "09:45",
                    read: true
                },
                {
                    id: 2,
                    type: "sent",
                    content: "Package is ready for pickup at the farm",
                    timestamp: "10:15",
                    read: true
                },
                {
                    id: 3,
                    type: "received",
                    content: "Your package has been picked up and is on its way",
                    timestamp: "10:26",
                    read: false
                }
            ]
        },
        {
            id: 2,
            type: 'delivery',
            partner: {
                name: "Fast Transport",
                icon: "fas fa-truck",
                color: "#1976d2",
                info: "Order #CMD0020",
                phone: "+237 2 20 98 76 54",
                email: "support@fasttransport.cm"
            },
            lastMessage: "Delivery scheduled for tomorrow at 2 PM",
            timestamp: "10:26",
            unread: 1,
            orderId: "CMD0020",
            messages: [
                {
                    id: 1,
                    type: "received",
                    content: "We've received order #CMD0020 for delivery",
                    timestamp: "09:30",
                    read: true
                },
                {
                    id: 2,
                    type: "sent",
                    content: "Great! When can you pick it up?",
                    timestamp: "09:45",
                    read: true
                },
                {
                    id: 3,
                    type: "received",
                    content: "Delivery scheduled for tomorrow at 2 PM",
                    timestamp: "10:26",
                    read: false
                }
            ]
        },
        {
            id: 3,
            type: 'customer',
            partner: {
                name: "Merge Ngoroo",
                icon: "fas fa-user",
                color: "#7b1fa2",
                info: "Customer • Order #CMD0021",
                phone: "+237 6 12 34 59 78",
                email: "merge@email.com"
            },
            lastMessage: "Thank you for the fresh tomatoes!",
            timestamp: "Yesterday",
            unread: 0,
            orderId: "CMD0021",
            messages: [
                {
                    id: 1,
                    type: "received",
                    content: "Hi, when will my order be delivered?",
                    timestamp: "Yesterday, 14:30",
                    read: true
                },
                {
                    id: 2,
                    type: "sent",
                    content: "It's scheduled for delivery today between 2-4 PM",
                    timestamp: "Yesterday, 14:45",
                    read: true
                },
                {
                    id: 3,
                    type: "received",
                    content: "Thank you for the fresh tomatoes!",
                    timestamp: "Yesterday, 16:20",
                    read: true
                }
            ]
        },
        {
            id: 4,
            type: 'support',
            partner: {
                name: "TERRABIA Support",
                icon: "fas fa-headset",
                color: "#f57c00",
                info: "Platform Support",
                phone: "+237 2 22 11 00 99",
                email: "support@terrabia.cm"
            },
            lastMessage: "Your payment has been processed successfully",
            timestamp: "2 days ago",
            unread: 0,
            messages: [
                {
                    id: 1,
                    type: "sent",
                    content: "I have an issue with my payment",
                    timestamp: "2 days ago, 11:20",
                    read: true
                },
                {
                    id: 2,
                    type: "received",
                    content: "Your payment has been processed successfully",
                    timestamp: "2 days ago, 11:45",
                    read: true
                }
            ]
        }
    ];

    // DOM Elements
    const conversationsList = document.getElementById('conversationsList');
    const chatMessages = document.getElementById('chatMessages');
    const chatPartnerName = document.getElementById('chatPartnerName');
    const chatPartnerInfo = document.getElementById('chatPartnerInfo');
    const chatInput = document.getElementById('chatInput');
    const sendMessageBtn = document.getElementById('sendMessageBtn');
    const searchConversations = document.getElementById('searchConversations');
    const unreadBadge = document.querySelector('.unread-badge');

    let currentConversationId = null;
    let isTyping = false;

    // Load conversations
    function loadConversations(searchTerm = '') {
        conversationsList.innerHTML = '';
        
        const filteredConversations = searchTerm 
            ? conversations.filter(conv => 
                conv.partner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                conv.lastMessage.toLowerCase().includes(searchTerm.toLowerCase())
            )
            : conversations;
        
        filteredConversations.forEach(conversation => {
            const conversationItem = createConversationItem(conversation);
            conversationsList.appendChild(conversationItem);
        });
        
        updateUnreadCount();
    }

    // Create conversation item
    function createConversationItem(conversation) {
        const item = document.createElement('div');
        item.className = `conversation-item ${currentConversationId === conversation.id ? 'active' : ''}`;
        item.dataset.id = conversation.id;
        
        item.innerHTML = `
            <div class="conversation-avatar" style="background: ${conversation.partner.color}">
                <i class="${conversation.partner.icon}"></i>
            </div>
            <div class="conversation-info">
                <div class="conversation-header">
                    <h4 class="conversation-name">${conversation.partner.name}</h4>
                    <span class="conversation-time">${conversation.timestamp}</span>
                </div>
                <p class="conversation-preview">${conversation.lastMessage}</p>
            </div>
            ${conversation.unread > 0 ? `<div class="conversation-badge">${conversation.unread}</div>` : ''}
        `;
        
        item.addEventListener('click', () => selectConversation(conversation.id));
        
        return item;
    }

    // Select conversation
    function selectConversation(conversationId) {
        const conversation = conversations.find(c => c.id === conversationId);
        if (!conversation) return;
        
        currentConversationId = conversationId;
        
        // Update active state
        document.querySelectorAll('.conversation-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`.conversation-item[data-id="${conversationId}"]`).classList.add('active');
        
        // Update chat header
        chatPartnerName.textContent = conversation.partner.name;
        chatPartnerInfo.textContent = conversation.partner.info;
        
        // Update partner avatar
        const avatar = document.querySelector('.chat-partner-avatar');
        avatar.style.background = conversation.partner.color;
        avatar.innerHTML = `<i class="${conversation.partner.icon}"></i>`;
        
        // Load messages
        loadMessages(conversation.messages);
        
        // Enable chat input
        chatInput.disabled = false;
        chatInput.placeholder = "Type your message here...";
        sendMessageBtn.disabled = false;
        
        // Mark as read
        markAsRead(conversationId);
        
        // Focus input
        chatInput.focus();
    }

    // Load messages
    function loadMessages(messages) {
        chatMessages.innerHTML = '';
        
        if (messages.length === 0) {
            chatMessages.innerHTML = `
                <div class="empty-chat">
                    <i class="fas fa-comment-alt"></i>
                    <h3>No messages yet</h3>
                    <p>Start the conversation</p>
                </div>
            `;
            return;
        }
        
        // Sort messages by timestamp (oldest first)
        const sortedMessages = [...messages].sort((a, b) => a.id - b.id);
        
        sortedMessages.forEach(message => {
            const messageElement = createMessageElement(message);
            chatMessages.appendChild(messageElement);
        });
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Create message element
    function createMessageElement(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${message.type}`;
        
        const time = message.timestamp;
        
        messageDiv.innerHTML = `
            <div class="message-content">${message.content}</div>
            <div class="message-time">${time}</div>
        `;
        
        return messageDiv;
    }

    // Send message
    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message || !currentConversationId) return;
        
        const conversation = conversations.find(c => c.id === currentConversationId);
        if (!conversation) return;
        
        // Add message to conversation
        const newMessage = {
            id: conversation.messages.length + 1,
            type: "sent",
            content: message,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            read: true
        };
        
        conversation.messages.push(newMessage);
        conversation.lastMessage = message;
        conversation.timestamp = newMessage.timestamp;
        
        // Add to UI
        const messageElement = createMessageElement(newMessage);
        chatMessages.appendChild(messageElement);
        
        // Clear input
        chatInput.value = '';
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Update conversation list
        loadConversations();
        
        // Show typing indicator and simulate reply
        simulateTyping(conversation);
    }

    // Simulate typing and reply
    function simulateTyping(conversation) {
        if (isTyping) return;
        
        isTyping = true;
        
        // Show typing indicator
        const typingIndicator = document.createElement('div');
        typingIndicator.className = 'typing-indicator';
        typingIndicator.innerHTML = `
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        `;
        chatMessages.appendChild(typingIndicator);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Generate random reply after 1-3 seconds
        setTimeout(() => {
            // Remove typing indicator
            typingIndicator.remove();
            
            // Generate reply based on conversation type
            let reply = "";
            if (conversation.type === 'delivery') {
                const replies = [
                    "Received. We'll update the delivery status.",
                    "Thank you. Our driver will confirm pickup.",
                    "Message noted. ETA updated.",
                    "Confirmed. Tracking will be updated shortly."
                ];
                reply = replies[Math.floor(Math.random() * replies.length)];
            } else if (conversation.type === 'customer') {
                const replies = [
                    "Thank you for your message!",
                    "We appreciate your feedback.",
                    "I'll check on that and get back to you.",
                    "Happy to help! Let me know if you need anything else."
                ];
                reply = replies[Math.floor(Math.random() * replies.length)];
            } else {
                reply = "Thank you for your message.";
            }
            
            // Add reply
            const replyMessage = {
                id: conversation.messages.length + 1,
                type: "received",
                content: reply,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                read: true
            };
            
            conversation.messages.push(replyMessage);
            conversation.lastMessage = reply;
            conversation.timestamp = replyMessage.timestamp;
            
            const replyElement = createMessageElement(replyMessage);
            chatMessages.appendChild(replyElement);
            
            // Scroll to bottom
            chatMessages.scrollTop = chatMessages.scrollHeight;
            
            // Update conversation list
            loadConversations();
            
            isTyping = false;
        }, 1000 + Math.random() * 2000);
    }

    // Mark conversation as read
    function markAsRead(conversationId) {
        const conversation = conversations.find(c => c.id === conversationId);
        if (conversation && conversation.unread > 0) {
            conversation.unread = 0;
            conversation.messages.forEach(msg => msg.read = true);
            updateUnreadCount();
        }
    }

    // Update unread count
    function updateUnreadCount() {
        const totalUnread = conversations.reduce((sum, conv) => sum + conv.unread, 0);
        if (unreadBadge) {
            unreadBadge.textContent = `${totalUnread} Unread`;
            unreadBadge.style.display = totalUnread > 0 ? 'block' : 'none';
        }
    }

    // Search conversations
    searchConversations.addEventListener('input', function() {
        loadConversations(this.value);
    });

    // Send message on button click
    sendMessageBtn.addEventListener('click', sendMessage);

    // Send message on Enter key (Shift+Enter for new line)
    chatInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
        
        // Auto-resize textarea
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
    });

    // Attachment button
    document.querySelector('.attachment-btn').addEventListener('click', function() {
        alert('File attachment feature coming soon!');
        // In a real app, this would open a file picker
    });

    // Chat action buttons
    document.querySelectorAll('.chat-action-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const icon = this.querySelector('i').className;
            if (icon.includes('phone')) {
                alert('Voice call feature coming soon!');
            } else if (icon.includes('video')) {
                alert('Video call feature coming soon!');
            } else {
                alert('More options coming soon!');
            }
        });
    });

    // Initialize conversations
    loadConversations();
}

// Update navigation to include messages
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.sidebar nav a');
    const sections = {
        'my-products': document.getElementById('productsSection'),
        'orders': document.getElementById('ordersSection'),
        'messages': document.getElementById('messagesSection'),
        'statistics': document.getElementById('statsSection'),
        'earnings': document.getElementById('earningsSection'),
        'settings': document.getElementById('settingsSection')
    };

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.parentElement.classList.remove('active'));
            
            // Add active class to clicked link
            this.parentElement.classList.add('active');
            
            // Get target section
            const target = this.getAttribute('href').replace('#', '');
            
            // Hide all sections
            Object.values(sections).forEach(section => {
                if (section) section.classList.remove('active');
            });
            
            // Show target section
            if (sections[target]) {
                sections[target].classList.add('active');
            }
            
            // Initialize specific section if needed
            if (target === 'orders') {
                initializeOrdersSection();
            } else if (target === 'messages') {
                initializeMessagesSection();
            }
        });
    });
}

// Mobile Chat Interface
let currentMobileChat = null;
let mobileChatMessages = [];

function openMobileChat(partnerName, partnerInfo, initialMessages = null) {
    document.body.classList.add('mobile-chat-active');
    document.getElementById('mobileChat').classList.add('active');
    
    // Update chat header
    document.getElementById('mobileChatPartner').textContent = partnerName;
    document.getElementById('mobileChatInfo').textContent = partnerInfo;
    
    // Load initial messages or sample messages
    if (initialMessages) {
        mobileChatMessages = initialMessages;
    } else {
        mobileChatMessages = getSampleChatMessages();
    }
    
    loadMobileChatMessages();
    
    // Focus input
    setTimeout(() => {
        document.getElementById('mobileChatInput').focus();
    }, 300);
    
    currentMobileChat = {
        partnerName,
        partnerInfo,
        isOnline: true
    };
}

function closeMobileChat() {
    document.body.classList.remove('mobile-chat-active');
    document.getElementById('mobileChat').classList.remove('active');
    currentMobileChat = null;
    mobileChatMessages = [];
}

function loadMobileChatMessages() {
    const container = document.getElementById('mobileChatMessages');
    container.innerHTML = '';
    
    // Add order info card
    const orderInfo = document.createElement('div');
    orderInfo.className = 'chat-order-info';
    orderInfo.innerHTML = `
        <div class="order-info-header">
            <span class="order-id">Order #CMD001</span>
            <span class="order-amount">2500 FCFA</span>
        </div>
        <div class="order-details">
            Customer: Merge Ngoroo<br>
            Delivery to: Details, Bonsberi<br>
            Items: Fresh tomatoes (2kg), Plantain bananas (1kg)
        </div>
    `;
    container.appendChild(orderInfo);
    
    // Add messages
    mobileChatMessages.forEach((message, index) => {
        const messageElement = createMobileMessageElement(message, index);
        container.appendChild(messageElement);
    });
    
    // Scroll to bottom
    container.scrollTop = container.scrollHeight;
}

function createMobileMessageElement(message, index) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `mobile-message ${message.type}`;
    
    let statusIcon = '';
    if (message.type === 'sent') {
        if (message.status === 'delivered') {
            statusIcon = '<i class="fas fa-check-double message-status delivered"></i>';
        } else if (message.status === 'read') {
            statusIcon = '<i class="fas fa-check-double message-status read"></i>';
        } else {
            statusIcon = '<i class="fas fa-check message-status"></i>';
        }
    }
    
    let contentHtml = '';
    if (message.content.includes('$')) {
        // Message with amount
        const [text, amount] = message.content.split('$');
        contentHtml = `
            <div class="message-content">${text.trim()}</div>
            <div class="message-meta">
                <span class="message-time">${message.time}</span>
                <span class="order-amount">${amount} FCFA</span>
                ${statusIcon}
            </div>
        `;
    } else {
        // Regular message
        contentHtml = `
            <div class="message-content">${message.content}</div>
            <div class="message-meta">
                <span class="message-time">${message.time}</span>
                ${statusIcon}
            </div>
        `;
    }
    
    messageDiv.innerHTML = contentHtml;
    
    // Add click event for status
    if (message.type === 'sent' && messageDiv.querySelector('.message-status')) {
        messageDiv.querySelector('.message-status').addEventListener('click', (e) => {
            showMessageStatusPopup(e.target, message.status);
        });
    }
    
    return messageDiv;
}

function sendMobileMessage() {
    const input = document.getElementById('mobileChatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add sent message
    const sentMessage = {
        type: 'sent',
        content: message,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'delivered'
    };
    
    mobileChatMessages.push(sentMessage);
    
    // Clear input
    input.value = '';
    input.style.height = 'auto';
    
    // Update UI
    const container = document.getElementById('mobileChatMessages');
    const messageElement = createMobileMessageElement(sentMessage, mobileChatMessages.length - 1);
    container.appendChild(messageElement);
    
    // Scroll to bottom
    container.scrollTop = container.scrollHeight;
    
    // Simulate reply after delay
    setTimeout(() => {
        simulateMobileReply();
    }, 1000 + Math.random() * 2000);
}

function sendQuickReply(text) {
    document.getElementById('mobileChatInput').value = text;
    sendMobileMessage();
}

function simulateMobileReply() {
    if (!currentMobileChat) return;
    
    const replies = [
        "Hello! Yes, I can handle it.",
        "Which area is it for?",
        "Perfect, I'll be there in 30 minutes",
        "I've updated the delivery status",
        "The package has been picked up",
        "ETA: 45 minutes"
    ];
    
    const randomReply = replies[Math.floor(Math.random() * replies.length)];
    
    // Add received message
    const receivedMessage = {
        type: 'received',
        content: randomReply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    mobileChatMessages.push(receivedMessage);
    
    // Update UI
    const container = document.getElementById('mobileChatMessages');
    const messageElement = createMobileMessageElement(receivedMessage, mobileChatMessages.length - 1);
    container.appendChild(messageElement);
    
    // Scroll to bottom
    container.scrollTop = container.scrollHeight;
    
    // Show typing indicator temporarily
    showTypingIndicator();
}

function showTypingIndicator() {
    const container = document.getElementById('mobileChatMessages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'mobile-typing-indicator';
    typingDiv.innerHTML = `
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
    `;
    
    container.appendChild(typingDiv);
    container.scrollTop = container.scrollHeight;
    
    // Remove after 1-2 seconds
    setTimeout(() => {
        typingDiv.remove();
    }, 1000 + Math.random() * 1000);
}

function getSampleChatMessages() {
    return [
        {
            type: 'received',
            content: 'Hello, I have an order to deliver $250',
            time: '10:15'
        },
        {
            type: 'sent',
            content: 'Hello! Yes, I can handle it. $125',
            time: '10:16',
            status: 'read'
        },
        {
            type: 'received',
            content: 'Which area is it for?',
            time: '10:17'
        },
        {
            type: 'sent',
            content: "It's for Cloudy, order CMD001. $255",
            time: '10:18',
            status: 'read'
        },
        {
            type: 'received',
            content: 'Perfect, I\'ll be there in 30 minutes $150',
            time: '10:19'
        }
    ];
}

function showMessageStatusPopup(element, status) {
    // Remove existing popup
    const existingPopup = document.querySelector('.message-status-popup');
    if (existingPopup) existingPopup.remove();
    
    // Create new popup
    const popup = document.createElement('div');
    popup.className = 'message-status-popup';
    
    let statusText = '';
    switch(status) {
        case 'sent':
            statusText = 'Sent';
            break;
        case 'delivered':
            statusText = 'Delivered';
            break;
        case 'read':
            statusText = 'Read';
            break;
        default:
            statusText = 'Sent';
    }
    
    popup.textContent = statusText;
    
    // Position popup
    const rect = element.getBoundingClientRect();
    popup.style.top = `${rect.top - 45}px`;
    popup.style.right = `${window.innerWidth - rect.right}px`;
    
    document.body.appendChild(popup);
    
    // Remove after 2 seconds
    setTimeout(() => {
        popup.remove();
    }, 2000);
}

// Mobile Navigation
function switchMobileTab(tab) {
    // Update active tab
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    event.currentTarget.classList.add('active');
    
    // Switch to corresponding section
    switch(tab) {
        case 'dashboard':
            showMobileSection('productsSection');
            break;
        case 'products':
            showMobileSection('productsSection');
            break;
        case 'orders':
            showMobileSection('ordersSection');
            break;
        case 'messages':
            showMobileSection('messagesSection');
            break;
        case 'profile':
            showMobileSection('settingsSection');
            break;
    }
    
    // Close mobile chat if open
    if (document.getElementById('mobileChat').classList.contains('active')) {
        closeMobileChat();
    }
}

function showMobileSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.orders-section, .messages-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    const section = document.getElementById(sectionId);
    if (section) {
        section.classList.add('active');
        
        // Initialize if needed
        if (sectionId === 'ordersSection') {
            initializeOrdersSection();
        } else if (sectionId === 'messagesSection') {
            initializeMessagesSection();
        }
    }
}

// Mobile chat input auto-resize
document.addEventListener('DOMContentLoaded', function() {
    const mobileInput = document.getElementById('mobileChatInput');
    if (mobileInput) {
        mobileInput.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = (this.scrollHeight) + 'px';
        });
        
        mobileInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMobileMessage();
            }
        });
    }
    
    // Mobile chat attachment buttons
    document.querySelectorAll('.chat-attachment-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-paperclip')) {
                alert('File attachment coming soon!');
            } else if (icon.classList.contains('fa-microphone')) {
                alert('Voice recording coming soon!');
            }
        });
    });
    
    // Mobile chat header actions
    document.querySelectorAll('.header-action-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-phone')) {
                alert('Voice call coming soon!');
            } else {
                alert('More options coming soon!');
            }
        });
    });
    
    // Make conversation items open mobile chat
    document.addEventListener('click', function(e) {
        if (e.target.closest('.conversation-item')) {
            const item = e.target.closest('.conversation-item');
            const conversationId = item.dataset.id;
            
            // Find conversation
            const conversation = conversations.find(c => c.id == conversationId);
            if (conversation) {
                openMobileChat(
                    conversation.partner.name,
                    conversation.partner.info,
                    conversation.messages.map(msg => ({
                        type: msg.type,
                        content: msg.content,
                        time: msg.timestamp,
                        status: msg.type === 'sent' ? 'read' : null
                    }))
                );
            }
        }
    });
});

// Initialize mobile view on small screens
function initializeMobileView() {
    if (window.innerWidth <= 768) {
        // Show bottom navigation
        document.querySelector('.bottom-nav').style.display = 'block';
        
        // Initialize first section
        showMobileSection('productsSection');
        
        // Update active nav item
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === '#products') {
                item.classList.add('active');
            }
        });
    } else {
        // Hide bottom navigation on desktop
        document.querySelector('.bottom-nav').style.display = 'none';
    }
}

// Update main initialization
document.addEventListener('DOMContentLoaded', function() {
    initializeProducts();
    initializeNavigation();
    initializeMobileView();
    
    // Start with products section
    document.getElementById('productsSection').classList.add('active');
    
    // Logout button
    const logoutBtn = document.querySelector('.btn-logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to logout?')) {
                window.location.href = 'login.html';
            }
        });
    }
    
    // Window resize handler
    window.addEventListener('resize', initializeMobileView);
});

// Add mobile chat open function to global scope
window.openMobileChatFromOrders = function(orderId) {
    // Find order
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    // Open chat with delivery agency
    openMobileChat(
        order.deliveryAgency,
        `Order #${order.id} • Delivery`,
        [
            {
                type: 'received',
                content: `Hello, I have order #${order.id} to deliver $${parseInt(order.total)}`,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
        ]
    );
};

// Update contact delivery function to also open mobile chat
window.contactDelivery = function(orderId) {
    if (window.innerWidth <= 768) {
        openMobileChatFromOrders(orderId);
    } else {
        openDeliveryModal(orderId);
    }
};

// Profile Management
function initializeProfileSection() {
    // Profile data
    const profileData = {
        farmName: "Nigya Farm",
        farmerName: "John Doe",
        email: "nigya.farm@email.com",
        phone: "+237 6 98 70 54 32",
        location: "Douala, Bonaberi",
        farmDescription: "Organic farm specializing in fresh vegetables and fruits. Certified organic since 2023.",
        farmSize: "5",
        joinDate: "January 2023",
        verificationStatus: "verified",
        subscription: "premium"
    };

    // DOM Elements
    const editProfileModal = document.getElementById('editProfileModal');
    const editProfileForm = document.getElementById('editProfileForm');
    const logoutBtn = document.querySelector('.btn-logout[onclick="logout()"]');

    // Edit Profile
    window.editProfile = function() {
        // Fill form with current data
        document.getElementById('farmName').value = profileData.farmName;
        document.getElementById('farmerName').value = profileData.farmerName;
        document.getElementById('email').value = profileData.email;
        document.getElementById('phone').value = profileData.phone;
        document.getElementById('location').value = profileData.location;
        document.getElementById('farmDescription').value = profileData.farmDescription;
        document.getElementById('farmSize').value = profileData.farmSize;
        
        // Show modal
        editProfileModal.style.display = 'flex';
    };

    window.closeEditProfileModal = function() {
        editProfileModal.style.display = 'none';
    };

    // Edit Profile Form Submit
    if (editProfileForm) {
        editProfileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Update profile data
            profileData.farmName = document.getElementById('farmName').value;
            profileData.farmerName = document.getElementById('farmerName').value;
            profileData.email = document.getElementById('email').value;
            profileData.phone = document.getElementById('phone').value;
            profileData.location = document.getElementById('location').value;
            profileData.farmDescription = document.getElementById('farmDescription').value;
            profileData.farmSize = document.getElementById('farmSize').value;
            
            // Update UI
            updateProfileUI();
            
            // Close modal
            closeEditProfileModal();
            
            // Show success message
            showNotification('Profile updated successfully!', 'success');
        });
    }

    // Update Profile UI
    function updateProfileUI() {
        // Update main profile info
        document.querySelector('.profile-details h2').textContent = profileData.farmName;
        
        // Update info items
        const emailElement = document.querySelector('.info-item:nth-child(1) .info-value');
        const phoneElement = document.querySelector('.info-item:nth-child(2) .info-value');
        const locationElement = document.querySelector('.info-item:nth-child(3) .info-value');
        
        if (emailElement) emailElement.textContent = profileData.email;
        if (phoneElement) phoneElement.textContent = profileData.phone;
        if (locationElement) locationElement.textContent = profileData.location;
    }

    // Edit individual field
    window.editField = function(field) {
        let currentValue = '';
        let newValue = '';
        
        switch(field) {
            case 'email':
                currentValue = profileData.email;
                newValue = prompt('Enter new email:', currentValue);
                if (newValue && newValue !== currentValue) {
                    profileData.email = newValue;
                    updateProfileUI();
                    showNotification('Email updated successfully!', 'success');
                }
                break;
                
            case 'phone':
                currentValue = profileData.phone;
                newValue = prompt('Enter new phone number:', currentValue);
                if (newValue && newValue !== currentValue) {
                    profileData.phone = newValue;
                    updateProfileUI();
                    showNotification('Phone number updated successfully!', 'success');
                }
                break;
                
            case 'location':
                currentValue = profileData.location;
                newValue = prompt('Enter new location:', currentValue);
                if (newValue && newValue !== currentValue) {
                    profileData.location = newValue;
                    updateProfileUI();
                    showNotification('Location updated successfully!', 'success');
                }
                break;
        }
    };

    // Edit bank details
    window.editBankDetails = function() {
        alert('Bank details editing coming soon!');
        // In a real app, this would open a modal for editing bank details
    };

    // Share profile
    window.shareProfile = function() {
        const shareUrl = `https://terrabia.cm/farmers/${profileData.farmName.toLowerCase().replace(/\s+/g, '-')}`;
        const shareText = `Check out ${profileData.farmName} on TERRABIA!`;
        
        if (navigator.share) {
            navigator.share({
                title: profileData.farmName,
                text: shareText,
                url: shareUrl
            });
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(shareUrl).then(() => {
                showNotification('Profile link copied to clipboard!', 'success');
            });
        }
    };

    // Settings functions
    window.openNotificationSettings = function() {
        alert('Notification settings coming soon!');
    };

    window.openPrivacySettings = function() {
        alert('Privacy settings coming soon!');
    };

    window.openPaymentSettings = function() {
        alert('Payment settings coming soon!');
    };

    window.openHelpCenter = function() {
        alert('Help center coming soon!');
    };

    window.openAbout = function() {
        alert('About TERRABIA coming soon!');
    };

    window.manageSubscription = function() {
        alert('Subscription management coming soon!');
    };

    window.upgradePlan = function() {
        alert('Plan upgrade coming soon!');
    };

    // Logout function
    window.logout = function() {
        if (confirm('Are you sure you want to logout?')) {
            // In a real app, this would clear auth tokens and redirect
            showNotification('Logging out...', 'info');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1000);
        }
    };

    // Toggle switch functionality
    document.querySelectorAll('.toggle-switch input').forEach(toggle => {
        toggle.addEventListener('change', function() {
            const action = this.checked ? 'enabled' : 'disabled';
            const setting = this.closest('.settings-item').querySelector('h4').textContent;
            showNotification(`${setting} ${action}`, 'info');
        });
    });

    // Avatar upload
    const avatarUpload = document.querySelector('.upload-btn input[type="file"]');
    if (avatarUpload) {
        avatarUpload.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    const avatarPreview = document.querySelector('.avatar-preview');
                    avatarPreview.innerHTML = `
                        <img src="${event.target.result}" alt="Farm Avatar">
                        <div class="avatar-overlay">
                            <i class="fas fa-camera"></i>
                        </div>
                    `;
                    showNotification('Profile picture updated!', 'success');
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // Initialize profile UI
    updateProfileUI();
}

// Update navigation to include profile
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.sidebar nav a');
    const sections = {
        'my-products': document.getElementById('productsSection'),
        'orders': document.getElementById('ordersSection'),
        'messages': document.getElementById('messagesSection'),
        'statistics': document.getElementById('statsSection'),
        'earnings': document.getElementById('earningsSection'),
        'settings': document.getElementById('profileSection') // Changed from settingsSection to profileSection
    };

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.parentElement.classList.remove('active'));
            
            // Add active class to clicked link
            this.parentElement.classList.add('active');
            
            // Get target section
            const target = this.getAttribute('href').replace('#', '');
            
            // Hide all sections
            Object.values(sections).forEach(section => {
                if (section) section.classList.remove('active');
            });
            
            // Show target section
            if (sections[target]) {
                sections[target].classList.add('active');
            }
            
            // Initialize specific section if needed
            if (target === 'orders') {
                initializeOrdersSection();
            } else if (target === 'messages') {
                initializeMessagesSection();
            } else if (target === 'settings') {
                initializeProfileSection();
            }
        });
    });
}

// Settings Management
function initializeSettingsSection() {
    // Settings data
    const settingsData = {
        notifications: {
            newOrders: true,
            lowStock: true,
            deliveryUpdates: true,
            payments: true
        },
        security: {
            twoFactorEnabled: true,
            lastPasswordChange: "2024-01-15"
        },
        payment: {
            bank: "Afriland First Bank",
            paymentMethods: 2
        },
        preferences: {
            language: "English",
            theme: "Light"
        }
    };

    // DOM Elements
    const changePasswordModal = document.getElementById('changePasswordModal');
    const deleteAccountModal = document.getElementById('deleteAccountModal');
    const changePasswordForm = document.getElementById('changePasswordForm');
    const passwordInput = document.getElementById('newPassword');
    const passwordStrength = document.getElementById('passwordStrength');
    const passwordStrengthText = document.getElementById('passwordStrengthText');

    // Go back to profile
    window.goBackToProfile = function() {
        // Hide settings section
        document.getElementById('settingsSection').classList.remove('active');
        
        // Show profile section
        document.getElementById('profileSection').classList.add('active');
        
        // Update navigation
        document.querySelectorAll('.sidebar nav li').forEach(li => {
            li.classList.remove('active');
        });
        document.querySelector('.sidebar nav a[href="#settings"]').parentElement.classList.add('active');
        
        // Update mobile navigation
        if (window.innerWidth <= 768) {
            document.querySelectorAll('.nav-item').forEach(item => {
                item.classList.remove('active');
                if (item.getAttribute('href') === '#profile') {
                    item.classList.add('active');
                }
            });
        }
    };

    // Open notification settings
    window.openNotificationSettings = function() {
        alert('Notification settings opened');
        // In a real app, this would show detailed notification settings
    };

    // Open change password modal
    window.openChangePassword = function() {
        changePasswordModal.style.display = 'flex';
        document.getElementById('currentPassword').focus();
    };

    window.closeChangePasswordModal = function() {
        changePasswordModal.style.display = 'none';
        changePasswordForm.reset();
        resetPasswordStrength();
    };

    // Password strength checker
    function checkPasswordStrength(password) {
        let strength = 0;
        
        if (password.length >= 8) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        
        return strength;
    }

    function updatePasswordStrength() {
        const password = passwordInput.value;
        const strength = checkPasswordStrength(password);
        
        // Reset classes
        passwordStrength.className = 'strength-fill';
        
        if (password.length === 0) {
            passwordStrength.style.width = '0%';
            passwordStrengthText.textContent = 'Password strength';
            return;
        }
        
        if (strength <= 2) {
            passwordStrength.classList.add('weak');
            passwordStrength.style.width = '33%';
            passwordStrengthText.textContent = 'Weak password';
        } else if (strength <= 4) {
            passwordStrength.classList.add('medium');
            passwordStrength.style.width = '66%';
            passwordStrengthText.textContent = 'Medium password';
        } else {
            passwordStrength.classList.add('strong');
            passwordStrength.style.width = '100%';
            passwordStrengthText.textContent = 'Strong password';
        }
    }

    function resetPasswordStrength() {
        passwordStrength.className = 'strength-fill';
        passwordStrength.style.width = '0%';
        passwordStrengthText.textContent = 'Password strength';
    }

    // Change password form
    if (changePasswordForm) {
        changePasswordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const currentPassword = document.getElementById('currentPassword').value;
            const newPassword = document.getElementById('newPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const logoutOtherDevices = document.getElementById('logoutOtherDevices').checked;
            
            // Validation
            if (newPassword !== confirmPassword) {
                alert('New passwords do not match!');
                return;
            }
            
            if (newPassword.length < 8) {
                alert('Password must be at least 8 characters long');
                return;
            }
            
            // In a real app, this would make an API call
            console.log('Changing password...');
            console.log('Logout other devices:', logoutOtherDevices);
            
            // Show success message
            showNotification('Password changed successfully!', 'success');
            
            // Close modal
            closeChangePasswordModal();
            
            // Update security data
            settingsData.security.lastPasswordChange = new Date().toISOString().split('T')[0];
        });
    }

    // Password strength real-time update
    if (passwordInput) {
        passwordInput.addEventListener('input', updatePasswordStrength);
    }

    // Two-factor authentication
    window.toggleTwoFactor = function() {
        const newStatus = !settingsData.security.twoFactorEnabled;
        
        if (newStatus) {
            // Enable 2FA
            if (confirm('Enable two-factor authentication?\nYou will need to set up an authenticator app.')) {
                settingsData.security.twoFactorEnabled = true;
                updateTwoFactorUI();
                showNotification('Two-factor authentication enabled!', 'success');
            }
        } else {
            // Disable 2FA
            if (confirm('Disable two-factor authentication?\nThis will make your account less secure.')) {
                settingsData.security.twoFactorEnabled = false;
                updateTwoFactorUI();
                showNotification('Two-factor authentication disabled', 'warning');
            }
        }
    };

    window.manageTwoFactor = function() {
        alert('Two-factor authentication management coming soon!');
        // In a real app, this would open 2FA setup/recovery
    };

    function updateTwoFactorUI() {
        const badge = document.querySelector('.status-badge');
        const statusText = document.querySelector('.two-factor-status span');
        
        if (settingsData.security.twoFactorEnabled) {
            badge.textContent = 'Active';
            badge.className = 'status-badge active';
            statusText.textContent = 'Two-factor authentication is enabled';
            document.querySelector('.two-factor-status i').style.color = '#2e7d32';
        } else {
            badge.textContent = 'Inactive';
            badge.className = 'status-badge inactive';
            statusText.textContent = 'Two-factor authentication is disabled';
            document.querySelector('.two-factor-status i').style.color = '#d32f2f';
        }
    }

    // Payment information
    window.openBankDetails = function() {
        alert('Bank details management coming soon!');
    };

    window.openPaymentMethods = function() {
        alert('Payment methods management coming soon!');
    };

    // Preferences
    window.changeLanguage = function() {
        const languages = [
            { code: 'en', name: 'English', flag: 'gb' },
            { code: 'fr', name: 'Français', flag: 'fr' },
            { code: 'es', name: 'Español', flag: 'es' },
            { code: 'pt', name: 'Português', flag: 'pt' }
        ];
        
        const languageList = languages.map(lang => 
            `${lang.name} (${lang.code.toUpperCase()})`
        ).join('\n');
        
        const choice = prompt(`Select language:\n\n${languageList}`, settingsData.preferences.language);
        
        if (choice) {
            const selectedLang = languages.find(lang => 
                choice.toLowerCase().includes(lang.code) || 
                choice.toLowerCase().includes(lang.name.toLowerCase())
            );
            
            if (selectedLang) {
                settingsData.preferences.language = selectedLang.name;
                document.querySelector('.language-name').textContent = selectedLang.name;
                document.querySelector('.language-flag img').src = `https://flagcdn.com/w40/${selectedLang.flag}.png`;
                document.querySelector('.language-flag img').srcset = `https://flagcdn.com/w80/${selectedLang.flag}.png 2x`;
                showNotification(`Language changed to ${selectedLang.name}`, 'success');
            }
        }
    };

    window.openThemeSettings = function() {
        alert('Theme settings coming soon!');
    };

    window.openDataSettings = function() {
        alert('Data & privacy settings coming soon!');
    };

    // Delete account
    window.deleteAccount = function() {
        deleteAccountModal.style.display = 'flex';
        document.getElementById('deleteConfirmation').focus();
    };

    window.closeDeleteAccountModal = function() {
        deleteAccountModal.style.display = 'none';
        document.getElementById('deleteConfirmation').value = '';
    };

    window.confirmDeleteAccount = function() {
        const confirmation = document.getElementById('deleteConfirmation').value;
        
        if (confirmation !== 'DELETE') {
            alert('Please type "DELETE" to confirm');
            return;
        }
        
        if (confirm('Are you absolutely sure? This action cannot be undone.')) {
            // In a real app, this would make an API call to delete account
            showNotification('Account deletion initiated...', 'info');
            
            setTimeout(() => {
                showNotification('Account deleted successfully', 'success');
                // Redirect to home page
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 2000);
            }, 3000);
        }
        
        closeDeleteAccountModal();
    };

    // Toggle switches
    document.querySelectorAll('.toggle-switch input').forEach((toggle, index) => {
        toggle.addEventListener('change', function() {
            const settingName = this.closest('.settings-item-advanced').querySelector('h4').textContent;
            const action = this.checked ? 'enabled' : 'disabled';
            
            // Update settings data
            switch(settingName) {
                case 'New orders':
                    settingsData.notifications.newOrders = this.checked;
                    break;
                case 'Low stock alerts':
                    settingsData.notifications.lowStock = this.checked;
                    break;
                case 'Delivery updates':
                    settingsData.notifications.deliveryUpdates = this.checked;
                    break;
                case 'Payment notifications':
                    settingsData.notifications.payments = this.checked;
                    break;
            }
            
            showNotification(`${settingName} ${action}`, 'info');
        });
    });

    // Initialize settings UI
    updateTwoFactorUI();
}

// Update navigation to include settings
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.sidebar nav a');
    const sections = {
        'my-products': document.getElementById('productsSection'),
        'orders': document.getElementById('ordersSection'),
        'messages': document.getElementById('messagesSection'),
        'statistics': document.getElementById('statsSection'),
        'earnings': document.getElementById('earningsSection'),
        'settings': document.getElementById('settingsSection')
    };

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.parentElement.classList.remove('active'));
            
            // Add active class to clicked link
            this.parentElement.classList.add('active');
            
            // Get target section
            const target = this.getAttribute('href').replace('#', '');
            
            // Hide all sections
            Object.values(sections).forEach(section => {
                if (section) section.classList.remove('active');
            });
            
            // Show target section
            if (sections[target]) {
                sections[target].classList.add('active');
            }
            
            // Initialize specific section if needed
            if (target === 'orders') {
                initializeOrdersSection();
            } else if (target === 'messages') {
                initializeMessagesSection();
            } else if (target === 'settings') {
                initializeSettingsSection();
            }
        });
    });
}
