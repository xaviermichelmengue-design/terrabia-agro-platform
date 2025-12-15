// Marketplace JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Sample products data
    const products = [
        {
            id: 1,
            name: "Fresh tomatoes",
            farmer: "Hyper Farm",
            location: "Bomaka, Buea",
            price: "2500",
            unit: "kg",
            category: "vegetables",
            stock: 14,
            rating: 4.5,
            reviews: 24,
            image: "tomatoes.jpg",
            organic: false,
            featured: true,
            distance: "2.5 km",
            description: "Fresh red tomatoes harvested daily from our organic farm. Perfect for salads, sauces, and cooking."
        },
        {
            id: 2,
            name: "Mangoes",
            farmer: "Mango Paradise",
            location: "Muyuka, Southwest",
            price: "1300",
            unit: "kg",
            category: "fruits",
            stock: 14,
            rating: 4.8,
            reviews: 36,
            image: "mangoes.jpg",
            organic: true,
            featured: true,
            distance: "5.2 km",
            description: "Sweet and juicy mangoes, perfect for eating fresh or making juices."
        },
        {
            id: 3,
            name: "Organic lettuce",
            farmer: "Bio Farm Baboussou",
            location: "Bamendankwe",
            price: "1000",
            unit: "head",
            category: "vegetables",
            stock: 17,
            rating: 4.7,
            reviews: 18,
            image: "lettuce.jpg",
            organic: true,
            featured: true,
            distance: "3.8 km",
            description: "Crisp organic lettuce grown without pesticides. Perfect for salads."
        },
        {
            id: 4,
            name: "Plantain bananas",
            farmer: "Hyper Farm",
            location: "Bomaka, Buea",
            price: "900",
            unit: "kg",
            category: "fruits",
            stock: 16,
            rating: 4.4,
            reviews: 22,
            image: "plantains.jpg",
            organic: false,
            featured: false,
            distance: "2.5 km",
            description: "Fresh plantains perfect for frying, boiling, or making plantain chips."
        },
        {
            id: 5,
            name: "Local rice",
            farmer: "Bamenda Rice Field",
            location: "Bamenda",
            price: "2000",
            unit: "kg",
            category: "cereals",
            stock: 14,
            rating: 4.6,
            reviews: 31,
            image: "rice.jpg",
            organic: true,
            featured: true,
            distance: "15.3 km",
            description: "Locally grown rice, perfect for traditional dishes."
        },
        {
            id: 6,
            name: "Carrots",
            farmer: "Bio Farm Baboussou",
            location: "Bamendankwe",
            price: "1200",
            unit: "kg",
            category: "vegetables",
            stock: 15,
            rating: 4.3,
            reviews: 19,
            image: "carrots.jpg",
            organic: true,
            featured: false,
            distance: "3.8 km",
            description: "Fresh carrots packed with vitamins and nutrients."
        },
        {
            id: 7,
            name: "Avocados",
            farmer: "Green Valley Farm",
            location: "Limbe",
            price: "1500",
            unit: "kg",
            category: "fruits",
            stock: 12,
            rating: 4.9,
            reviews: 28,
            image: "avocados.jpg",
            organic: true,
            featured: true,
            distance: "8.7 km",
            description: "Creamy avocados perfect for guacamole, salads, or toast."
        },
        {
            id: 8,
            name: "Potatoes",
            farmer: "Highland Farm",
            location: "Bafut",
            price: "1800",
            unit: "kg",
            category: "vegetables",
            stock: 20,
            rating: 4.4,
            reviews: 25,
            image: "potatoes.jpg",
            organic: false,
            featured: false,
            distance: "12.5 km",
            description: "Fresh potatoes ideal for boiling, frying, or making stews."
        }
    ];

    // Sample farmers data
    const farmers = [
        {
            id: 1,
            name: "Hyper Farm",
            location: "Bomaka, Buea",
            products: 12,
            rating: 4.5,
            followers: 156,
            joined: "2022",
            description: "Specializing in fresh vegetables and fruits",
            image: "H"
        },
        {
            id: 2,
            name: "Bio Farm Baboussou",
            location: "Bamendankwe",
            products: 8,
            rating: 4.7,
            followers: 89,
            joined: "2021",
            description: "100% organic farm with sustainable practices",
            image: "B"
        },
        {
            id: 3,
            name: "Mango Paradise",
            location: "Muyuka, Southwest",
            products: 5,
            rating: 4.8,
            followers: 112,
            joined: "2023",
            description: "Specialized in mango cultivation",
            image: "M"
        },
        {
            id: 4,
            name: "Bamenda Rice Field",
            location: "Bamenda",
            products: 3,
            rating: 4.6,
            followers: 67,
            joined: "2020",
            description: "Traditional rice farming methods",
            image: "B"
        }
    ];

    // DOM Elements
    const productsGrid = document.getElementById('productsGrid');
    const farmersGrid = document.getElementById('farmersGrid');
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productDetailModal = document.getElementById('productDetailModal');
    const productDetailContent = document.getElementById('productDetailContent');

    // Current state
    let currentFilter = 'all';
    let currentSearch = '';
    let currentCategory = '';
    let currentPage = 1;
    const itemsPerPage = 6;

    // Initialize
    loadProducts();
    loadFarmers();

    // Load products
    function loadProducts() {
        productsGrid.innerHTML = '';
        
        // Filter products
        let filteredProducts = products;
        
        // Apply search filter
        if (currentSearch) {
            filteredProducts = filteredProducts.filter(product =>
                product.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
                product.farmer.toLowerCase().includes(currentSearch.toLowerCase()) ||
                product.location.toLowerCase().includes(currentSearch.toLowerCase())
            );
        }
        
        // Apply category filter
        if (currentCategory) {
            filteredProducts = filteredProducts.filter(product =>
                product.category === currentCategory
            );
        }
        
        // Apply type filter
        if (currentFilter !== 'all') {
            switch(currentFilter) {
                case 'featured':
                    filteredProducts = filteredProducts.filter(product => product.featured);
                    break;
                case 'nearby':
                    filteredProducts = filteredProducts.filter(product => 
                        parseFloat(product.distance) <= 10
                    );
                    break;
                case 'discount':
                    // For demo, products with ID < 5 have discount
                    filteredProducts = filteredProducts.filter(product => product.id < 5);
                    break;
                case 'organic':
                    filteredProducts = filteredProducts.filter(product => product.organic);
                    break;
            }
        }
        
        // Calculate pagination
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const paginatedProducts = filteredProducts.slice(startIndex, endIndex);
        
        if (paginatedProducts.length === 0) {
            productsGrid.innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1;">
                    <i class="fas fa-search"></i>
                    <h3>No products found</h3>
                    <p>Try adjusting your search or filters</p>
                </div>
            `;
            return;
        }
        
        paginatedProducts.forEach(product => {
            const productCard = createProductCard(product);
            productsGrid.appendChild(productCard);
        });
        
        updatePagination(filteredProducts.length);
    }

    // Create product card
    function createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.dataset.id = product.id;
        
        // Determine badge
        let badge = '';
        if (product.organic) badge = 'Organic';
        else if (product.featured) badge = 'Featured';
        else if (product.distance && parseFloat(product.distance) <= 5) badge = 'Nearby';
        
        card.innerHTML = `
            <div class="product-image">
                ${badge ? `<span class="product-badge">${badge}</span>` : ''}
                <button class="favorite-btn" onclick="toggleFavorite(${product.id}, event)">
                    <i class="far fa-heart"></i>
                </button>
            </div>
            <div class="product-details">
                <h3 class="product-title">
                    ${product.name} <span style="color: #666; font-size: 0.9rem;">#${product.stock}</span>
                </h3>
                <p class="product-location">
                    <i class="fas fa-map-marker-alt"></i> ${product.location}
                </p>
                <div class="product-farmer">
                    <div class="farmer-avatar">${product.farmer.charAt(0)}</div>
                    <span class="farmer-name">${product.farmer}</span>
                </div>
                <div class="product-stats">
                    <span class="stat-item">
                        <i class="fas fa-star"></i> ${product.rating}
                    </span>
                    <span class="stat-item">
                        <i class="fas fa-comment"></i> ${product.reviews}
                    </span>
                    <span class="stat-item">
                        <i class="fas fa-road"></i> ${product.distance}
                    </span>
                </div>
                <div class="product-price">
                    <div>
                        <span class="price-amount">${product.price} FCFA</span>
                        <span class="price-unit">/ ${product.unit}</span>
                    </div>
                    <button class="add-to-cart" onclick="addToCart(${product.id}, event)">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;
        
        // Add click event for product details
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.favorite-btn') && !e.target.closest('.add-to-cart')) {
                showProductDetails(product.id);
            }
        });
        
        return card;
    }

    // Load farmers
    function loadFarmers() {
        farmersGrid.innerHTML = '';
        
        farmers.forEach(farmer => {
            const farmerCard = createFarmerCard(farmer);
            farmersGrid.appendChild(farmerCard);
        });
    }

    // Create farmer card
    function createFarmerCard(farmer) {
        const card = document.createElement('div');
        card.className = 'farmer-card';
        
        card.innerHTML = `
            <div class="farmer-avatar-large">${farmer.image}</div>
            <h3>${farmer.name}</h3>
            <p class="farmer-location">${farmer.location}</p>
            <p style="color: #666; font-size: 0.9rem; margin-bottom: 15px;">${farmer.description}</p>
            <div class="farmer-stats">
                <div class="farmer-stat">
                    <span class="stat-number">${farmer.products}</span>
                    <span class="stat-label">Products</span>
                </div>
                <div class="farmer-stat">
                    <span class="stat-number">${farmer.rating}</span>
                    <span class="stat-label">Rating</span>
                </div>
                <div class="farmer-stat">
                    <span class="stat-number">${farmer.followers}</span>
                    <span class="stat-label">Followers</span>
                </div>
            </div>
            <button class="follow-btn" onclick="toggleFollow(${farmer.id}, this)">
                <i class="fas fa-plus"></i> Follow
            </button>
        `;
        
        // Add click event for farmer details
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.follow-btn')) {
                showFarmerDetails(farmer.id);
            }
        });
        
        return card;
    }

    // Search functionality
    searchButton.addEventListener('click', performSearch);
    searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    function performSearch() {
        currentSearch = searchInput.value.trim();
        currentPage = 1;
        loadProducts();
    }

    // Search by tag
    window.searchTag = function(tag) {
        searchInput.value = tag;
        performSearch();
    };

    // Filter by category
    window.filterByCategory = function(category) {
        currentCategory = currentCategory === category ? '' : category;
        currentPage = 1;
        loadProducts();
        
        // Update UI
        document.querySelectorAll('.category-card').forEach(card => {
            card.style.borderColor = card.querySelector('h3').textContent.toLowerCase().includes(category) ? 
                '#2e7d32' : 'transparent';
        });
    };

    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Update filter
            currentFilter = this.dataset.filter;
            currentPage = 1;
            loadProducts();
        });
    });

    // Toggle favorite
    window.toggleFavorite = function(productId, event) {
        event.stopPropagation();
        const button = event.currentTarget;
        const icon = button.querySelector('i');
        
        if (icon.classList.contains('far')) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            button.classList.add('active');
            showNotification('Added to favorites!', 'success');
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
            button.classList.remove('active');
            showNotification('Removed from favorites!', 'info');
        }
    };

    // Add to cart
    window.addToCart = function(productId, event) {
        event.stopPropagation();
        const product = products.find(p => p.id === productId);
        if (product) {
            showNotification(`Added ${product.name} to cart!`, 'success');
        }
    };

    // Toggle follow
    window.toggleFollow = function(farmerId, button) {
        const farmer = farmers.find(f => f.id === farmerId);
        if (!farmer) return;
        
        if (button.textContent.includes('Follow')) {
            button.innerHTML = '<i class="fas fa-check"></i> Following';
            button.classList.add('following');
            showNotification(`Now following ${farmer.name}!`, 'success');
        } else {
            button.innerHTML = '<i class="fas fa-plus"></i> Follow';
            button.classList.remove('following');
            showNotification(`Unfollowed ${farmer.name}`, 'info');
        }
    };

    // Show product details
    function showProductDetails(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;
        
        productDetailContent.innerHTML = `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px; padding: 20px;">
                <div>
                    <div style="height: 300px; background: #f5f5f5; border-radius: 12px; margin-bottom: 20px;"></div>
                    <div style="display: flex; gap: 10px;">
                        <div style="width: 80px; height: 80px; background: #e8f5e9; border-radius: 8px;"></div>
                        <div style="width: 80px; height: 80px; background: #e8f5e9; border-radius: 8px;"></div>
                        <div style="width: 80px; height: 80px; background: #e8f5e9; border-radius: 8px;"></div>
                    </div>
                </div>
                
                <div>
                    <h2 style="margin: 0 0 10px 0; color: #333;">${product.name}</h2>
                    <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 20px;">
                        <div style="display: flex; align-items: center; gap: 5px; color: #ff9800;">
                            <i class="fas fa-star"></i>
                            <span>${product.rating} (${product.reviews} reviews)</span>
                        </div>
                        <span style="color: #666;">•</span>
                        <div style="display: flex; align-items: center; gap: 5px; color: #666;">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${product.distance} away</span>
                        </div>
                    </div>
                    
                    <div style="background: #f8f9fa; padding: 20px; border-radius: 10px; margin-bottom: 20px;">
                        <h3 style="margin: 0 0 15px 0; color: #333; font-size: 1.2rem;">Product Details</h3>
                        <p style="color: #666; line-height: 1.6; margin: 0 0 15px 0;">${product.description}</p>
                        
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                            <div>
                                <div style="color: #666; font-size: 0.9rem; margin-bottom: 5px;">Category</div>
                                <div style="color: #333; font-weight: 500;">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</div>
                            </div>
                            <div>
                                <div style="color: #666; font-size: 0.9rem; margin-bottom: 5px;">Stock</div>
                                <div style="color: #333; font-weight: 500;">${product.stock} ${product.unit}s available</div>
                            </div>
                            <div>
                                <div style="color: #666; font-size: 0.9rem; margin-bottom: 5px;">Certification</div>
                                <div style="color: #333; font-weight: 500;">${product.organic ? 'Organic Certified' : 'Conventional'}</div>
                            </div>
                            <div>
                                <div style="color: #666; font-size: 0.9rem; margin-bottom: 5px;">Harvest Date</div>
                                <div style="color: #333; font-weight: 500;">Today</div>
                            </div>
                        </div>
                    </div>
                    
                    <div style="background: #e8f5e9; padding: 20px; border-radius: 10px; margin-bottom: 20px;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                            <div>
                                <div style="font-size: 2rem; font-weight: 700; color: #2e7d32;">${product.price} FCFA</div>
                                <div style="color: #666;">per ${product.unit}</div>
                            </div>
                            <div style="display: flex; gap: 10px;">
                                <button class="favorite-btn" style="width: 50px; height: 50px;">
                                    <i class="far fa-heart"></i>
                                </button>
                                <button class="add-to-cart" style="padding: 15px 30px;">
                                    <i class="fas fa-cart-plus"></i> Add to Cart
                                </button>
                            </div>
                        </div>
                        
                        <div style="display: flex; gap: 15px;">
                            <div style="flex: 1;">
                                <label style="display: block; color: #666; margin-bottom: 8px;">Quantity</label>
                                <div style="display: flex; align-items: center; gap: 10px;">
                                    <button style="width: 40px; height: 40px; border: 1px solid #ddd; background: white; border-radius: 6px; font-size: 1.2rem;">-</button>
                                    <input type="number" value="1" min="1" max="${product.stock}" style="width: 60px; padding: 10px; border: 1px solid #ddd; border-radius: 6px; text-align: center;">
                                    <button style="width: 40px; height: 40px; border: 1px solid #ddd; background: white; border-radius: 6px; font-size: 1.2rem;">+</button>
                                </div>
                            </div>
                            <div style="flex: 1;">
                                <label style="display: block; color: #666; margin-bottom: 8px;">Delivery</label>
                                <select style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 6px;">
                                    <option>Standard (2-3 days)</option>
                                    <option>Express (24 hours)</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    
                    <div style="display: flex; align-items: center; gap: 15px; padding: 20px; background: #f8f9fa; border-radius: 10px;">
                        <div style="width: 50px; height: 50px; background: #2e7d32; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 600;">${product.farmer.charAt(0)}</div>
                        <div style="flex: 1;">
                            <div style="font-weight: 600; color: #333;">${product.farmer}</div>
                            <div style="color: #666; font-size: 0.9rem;">Farmer since 2022 • ${product.rating}/5 rating</div>
                        </div>
                        <button class="follow-btn">Follow</button>
                    </div>
                </div>
            </div>
        `;
        
        document.getElementById('modalProductTitle').textContent = product.name;
        productDetailModal.style.display = 'flex';
    }

    // Close product modal
    window.closeProductModal = function() {
        productDetailModal.style.display = 'none';
    };

    // Show farmer details
    function showFarmerDetails(farmerId) {
        const farmer = farmers.find(f => f.id === farmerId);
        if (!farmer) return;
        
        alert(`Farmer: ${farmer.name}\nLocation: ${farmer.location}\nProducts: ${farmer.products}\nRating: ${farmer.rating}\nFollowers: ${farmer.followers}`);
    }

    // Pagination
    function updatePagination(totalItems) {
        const totalPages = Math.ceil(totalItems / itemsPerPage);
        // In a real app, you would update the pagination UI here
    }

    window.changePage = function(direction) {
        if (direction === 'prev' && currentPage > 1) {
            currentPage--;
        } else if (direction === 'next') {
            const totalItems = products.length;
            const totalPages = Math.ceil(totalItems / itemsPerPage);
            if (currentPage < totalPages) {
                currentPage++;
            }
        }
        loadProducts();
    };

    // Notification function
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="close-notification">&times;</button>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => notification.classList.add('show'), 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
        
        notification.querySelector('.close-notification').addEventListener('click', function() {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        });
    }

    // Add notification styles if not present
    if (!document.querySelector('style[data-notifications]')) {
        const style = document.createElement('style');
        style.dataset.notifications = true;
        style.textContent = `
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
            
            .notification.info {
                border-left: 4px solid #1976d2;
            }
            
            .close-notification {
                background: none;
                border: none;
                font-size: 1.2rem;
                cursor: pointer;
                color: #666;
            }
        `;
        document.head.appendChild(style);
    }
});
