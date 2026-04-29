// --- Product Data ---
const products = [
    {
        id: 1,
        title: "Radiance Vitamin C Serum",
        category: "skincare",
        price: 45.00,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=600",
        description: "Brighten and even out your skin tone with our potent Vitamin C serum. Formulated with hyaluronic acid to keep skin hydrated and glowing all day long. Perfect for daily use under makeup."
    },
    {
        id: 2,
        title: "Luminous Liquid Foundation",
        category: "makeup",
        price: 38.00,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&q=80&w=600",
        description: "A lightweight, buildable foundation that provides a flawless, natural-looking finish while nourishing the skin with essential vitamins. Available in 40 inclusive shades."
    },
    {
        id: 3,
        title: "Hydrating Rose Water Toner",
        category: "skincare",
        price: 24.00,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=600",
        description: "Soothe and refresh your skin with pure, organic rose water toner. Restores pH balance and preps skin for serums and moisturizers. A must-have for your skincare routine."
    },
    {
        id: 4,
        title: "Velvet Matte Lipstick",
        category: "makeup",
        price: 22.00,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&q=80&w=600",
        description: "Long-lasting, intensely pigmented lipstick with a comfortable matte finish that won't dry out your lips. Enriched with shea butter for supreme hydration."
    },
    {
        id: 5,
        title: "Nourishing Hair Elixir",
        category: "haircare",
        price: 32.00,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&q=80&w=600",
        description: "A luxurious blend of argan, jojoba, and almond oils designed to repair damaged hair, reduce frizz, and add incredible shine without weighing your hair down."
    },
    {
        id: 6,
        title: "Revitalizing Night Cream",
        category: "skincare",
        price: 55.00,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&q=80&w=600",
        description: "Deeply moisturizing night cream that works while you sleep to repair the skin's barrier, boost collagen production, and minimize fine lines and wrinkles."
    },
    {
        id: 7,
        title: "Volumizing Mascara",
        category: "makeup",
        price: 26.00,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&q=80&w=600",
        description: "Get dramatic volume and extreme length with just one coat. Our specially designed wand catches every lash. Water-resistant and smudge-proof formula."
    },
    {
        id: 8,
        title: "Purifying Scalp Detox Scrub",
        category: "haircare",
        price: 28.00,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=600",
        description: "Purify your scalp with this gentle exfoliating scrub. Removes product buildup, balances oil production, and promotes healthy, strong hair growth from the roots."
    }
];

// --- Global State ---
let cart = [];
let wishlist = [];

// --- DOM Elements ---
const productGrid = document.getElementById('product-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');

const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartCount = document.getElementById('cart-count');

const headerWishlistBtn = document.getElementById('header-wishlist-btn');
const closeWishlistBtn = document.getElementById('close-wishlist');
const wishlistSidebar = document.getElementById('wishlist-sidebar');
const wishlistItemsContainer = document.getElementById('wishlist-items');

const wishlistCount = document.getElementById('wishlist-count');
const themeToggle = document.getElementById('theme-toggle');

const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');

const quickViewModal = document.getElementById('quick-view-modal');
const modalBody = document.getElementById('modal-body');
const closeModalBtn = document.querySelector('.close-modal');

// --- Initialization ---
function init() {
    renderProducts(products);
    setupEventListeners();
    loadCart();
    loadWishlist();
    checkTheme();
}

// --- Render Functions ---
function renderProducts(productsToRender) {
    productGrid.innerHTML = '';
    
    if (productsToRender.length === 0) {
        productGrid.innerHTML = '<div class="no-results" style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-light);"><i class="fas fa-box-open" style="font-size: 3rem; margin-bottom: 15px;"></i><br><h3>No products found.</h3><p>Try adjusting your search or filters.</p></div>';
        return;
    }
    
    productsToRender.forEach((product, index) => {
        const isWishlisted = wishlist.includes(product.id);
        
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        // Add staggered animation delay
        productCard.style.animation = `fadeInUP 0.5s ease forwards ${index * 0.1}s`;
        productCard.style.opacity = '0';
        
        productCard.innerHTML = `
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.title}" class="product-image" onclick="openQuickView(${product.id})">
                <div class="product-actions">
                    <button class="action-btn wishlist-btn ${isWishlisted ? 'wishlist-active' : ''}" onclick="toggleWishlist(${product.id}, this)" title="Add to Wishlist">
                        <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                    <button class="action-btn view-btn" onclick="openQuickView(${product.id})" title="Quick View">
                        <i class="far fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title" onclick="openQuickView(${product.id})">${product.title}</h3>
                <div class="product-rating">
                    ${generateRatingStars(product.rating)}
                </div>
                <div class="product-bottom">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="add-to-cart" onclick="addToCart(${product.id})" title="Add to Cart">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        `;
        productGrid.appendChild(productCard);
    });
}

function generateRatingStars(rating) {
    let starsHtml = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
        starsHtml += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        starsHtml += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        starsHtml += '<i class="far fa-star"></i>';
    }
    
    return starsHtml + ` <span>(${rating})</span>`;
}

// --- Event Listeners Setup ---
function setupEventListeners() {
    // Category Filtering
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const category = btn.getAttribute('data-filter');
            if (category === 'all') {
                renderProducts(products);
            } else {
                const filtered = products.filter(p => p.category === category);
                renderProducts(filtered);
            }
        });
    });
    
    // Category Cards (Home Page)
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.getAttribute('data-category');
            
            filterBtns.forEach(b => b.classList.remove('active'));
            const targetBtn = document.querySelector(`[data-filter="${category}"]`);
            if(targetBtn) targetBtn.classList.add('active');
            
            document.getElementById('products').scrollIntoView({ behavior: 'smooth', block: 'start' });
            
            const filtered = products.filter(p => p.category === category);
            renderProducts(filtered);
        });
    });

    // Search
    if(searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase().trim();
            
            if (searchTerm.length === 0) {
                searchResults.classList.remove('active');
                searchResults.innerHTML = '';
                filterBtns.forEach(b => b.classList.remove('active'));
                document.querySelector('[data-filter="all"]').classList.add('active');
                renderProducts(products);
                return;
            }

            const filtered = products.filter(p => 
                p.title.toLowerCase().includes(searchTerm) || 
                p.category.toLowerCase().includes(searchTerm)
            );
            
            // Show search results dropdown
            searchResults.classList.add('active');
            searchResults.innerHTML = '';
            
            if (filtered.length === 0) {
                searchResults.innerHTML = '<div style="padding: 15px; color: var(--text-light); text-align: center;">No products found</div>';
            } else {
                filtered.forEach(p => {
                    const div = document.createElement('div');
                    div.className = 'search-result-item';
                    div.innerHTML = `
                        <img src="${p.image}" alt="${p.title}">
                        <div class="search-result-info">
                            <h4>${p.title}</h4>
                            <p>$${p.price.toFixed(2)}</p>
                        </div>
                    `;
                    div.onclick = () => {
                        searchResults.classList.remove('active');
                        searchInput.value = '';
                        openQuickView(p.id);
                    };
                    searchResults.appendChild(div);
                });
            }
            
            filterBtns.forEach(b => b.classList.remove('active'));
            document.querySelector('[data-filter="all"]').classList.add('active');
            
            renderProducts(filtered);
            
            // Scroll to products if user starts typing while not looking at grid
            if(searchTerm.length > 0) {
                 const rect = document.getElementById('products').getBoundingClientRect();
                 if(rect.top > window.innerHeight || rect.bottom < 0) {
                    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
                 }
            }
        });

        // Close search results when clicking outside
        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
                searchResults.classList.remove('active');
            }
        });
    }
    
    // Cart Sidebar Toggle
    cartBtn.addEventListener('click', toggleCart);
    closeCartBtn.addEventListener('click', toggleCart);
    
    // Wishlist Sidebar Toggle
    headerWishlistBtn.addEventListener('click', toggleWishlistSidebar);
    closeWishlistBtn.addEventListener('click', toggleWishlistSidebar);

    cartOverlay.addEventListener('click', () => {
        if(cartSidebar.classList.contains('active')) toggleCart();
        if(wishlistSidebar.classList.contains('active')) toggleWishlistSidebar();
    });
    
    // Mobile Menu
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if(navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileMenuBtn.querySelector('i').classList.remove('fa-times');
            mobileMenuBtn.querySelector('i').classList.add('fa-bars');
        });
    });
    
    // Quick View Modal Close
    closeModalBtn.addEventListener('click', closeQuickView);
    quickViewModal.addEventListener('click', (e) => {
        if (e.target === quickViewModal) {
            closeQuickView();
        }
    });
    
    // Theme Toggle
    themeToggle.addEventListener('click', toggleTheme);

    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.style.boxShadow = 'var(--shadow-md)';
        } else {
            header.style.boxShadow = 'var(--shadow-sm)';
        }
    });
}

// --- Cart Logic ---
function toggleCart() {
    cartSidebar.classList.toggle('active');
    cartOverlay.classList.toggle('active');
    if(cartSidebar.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

// Make function global so inline onclick can access it
window.addToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartUI();
    
    // Visual feedback animation
    cartBtn.classList.add('bounce');
    setTimeout(() => cartBtn.classList.remove('bounce'), 400);

    // Optional: Auto open cart
    // toggleCart(); 
}

window.removeFromCart = function(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

window.updateQuantity = function(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function updateCartUI() {
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div style="text-align:center; padding:40px 0; color:var(--text-light);"><i class="fas fa-shopping-bag" style="font-size:3rem; margin-bottom:15px; opacity:0.5;"></i><p>Your cart is empty.</p></div>';
        cartTotalPrice.textContent = '$0.00';
        cartCount.textContent = '0';
        return;
    }
    
    let total = 0;
    let count = 0;
    
    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;
        
        const cartItem = document.createElement('div');
        cartItem.classList.add('cart-item');
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})" title="Remove">
                <i class="fas fa-trash-alt"></i>
            </button>
        `;
        cartItemsContainer.appendChild(cartItem);
    });
    
    cartTotalPrice.textContent = `$${total.toFixed(2)}`;
    cartCount.textContent = count;

    // Pulse animation on count
    cartCount.style.transform = 'scale(1.5)';
    setTimeout(() => { cartCount.style.transform = 'scale(1)'; }, 200);
}

function saveCart() {
    localStorage.setItem('auraCart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('auraCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

// --- Wishlist Logic ---
function toggleWishlistSidebar() {
    wishlistSidebar.classList.toggle('active');
    cartOverlay.classList.toggle('active');
    if(wishlistSidebar.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

window.toggleWishlist = function(productId, btnElement) {
    const index = wishlist.indexOf(productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        if(btnElement) {
            btnElement.classList.remove('wishlist-active');
            btnElement.innerHTML = '<i class="far fa-heart"></i>';
        } else {
            // Update grid button if we remove from sidebar
            renderProducts(products);
        }
    } else {
        wishlist.push(productId);
        if(btnElement) {
            btnElement.classList.add('wishlist-active');
            btnElement.innerHTML = '<i class="fas fa-heart"></i>';
            btnElement.style.transform = 'scale(1.3)';
            setTimeout(() => btnElement.style.transform = 'scale(1)', 200);
        }
    }
    
    updateWishlistCount();
    saveWishlist();
    updateWishlistUI();
}

function updateWishlistCount() {
    wishlistCount.textContent = wishlist.length;
    wishlistCount.style.transform = 'scale(1.5)';
    setTimeout(() => { wishlistCount.style.transform = 'scale(1)'; }, 200);
}

function updateWishlistUI() {
    wishlistItemsContainer.innerHTML = '';
    
    if (wishlist.length === 0) {
        wishlistItemsContainer.innerHTML = '<div style="text-align:center; padding:40px 0; color:var(--text-light);"><i class="far fa-heart" style="font-size:3rem; margin-bottom:15px; opacity:0.5;"></i><p>Your wishlist is empty.</p></div>';
        return;
    }
    
    wishlist.forEach(productId => {
        const item = products.find(p => p.id === productId);
        if(!item) return;

        const wishlistItem = document.createElement('div');
        wishlistItem.classList.add('cart-item');
        wishlistItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" style="cursor: pointer;" onclick="openQuickView(${item.id}); toggleWishlistSidebar();">
            <div class="cart-item-info">
                <div class="cart-item-title" style="cursor: pointer;" onclick="openQuickView(${item.id}); toggleWishlistSidebar();">${item.title}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <button class="btn btn-primary" style="padding: 5px 15px; font-size: 0.8rem; margin-top: 5px;" onclick="addToCart(${item.id})">Add to Cart</button>
            </div>
            <button class="remove-item" onclick="toggleWishlist(${item.id}, null)" title="Remove">
                <i class="fas fa-trash-alt"></i>
            </button>
        `;
        wishlistItemsContainer.appendChild(wishlistItem);
    });
}

function saveWishlist() {
    localStorage.setItem('auraWishlist', JSON.stringify(wishlist));
}

function loadWishlist() {
    const savedWishlist = localStorage.getItem('auraWishlist');
    if (savedWishlist) {
        wishlist = JSON.parse(savedWishlist);
        updateWishlistCount();
        updateWishlistUI();
    }
}

// --- Quick View Modal ---
window.openQuickView = function(productId) {
    const product = products.find(p => p.id === productId);
    
    modalBody.innerHTML = `
        <div class="modal-image">
            <img src="${product.image}" alt="${product.title}">
        </div>
        <div class="modal-info">
            <span class="product-category" style="color: var(--primary-color); font-weight: 600; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 10px; display: block; font-size: 0.9rem;">${product.category}</span>
            <h2>${product.title}</h2>
            <div class="product-rating" style="margin-bottom: 25px; font-size: 1.1rem;">
                ${generateRatingStars(product.rating)}
            </div>
            <div class="modal-price">$${product.price.toFixed(2)}</div>
            <p class="modal-desc">${product.description}</p>
            <button class="btn btn-primary" onclick="addToCart(${product.id}); closeQuickView();" style="width: 100%; padding: 15px; font-size: 1.1rem; border-radius: 30px;">
                Add to Cart <i class="fas fa-shopping-bag" style="margin-left: 8px;"></i>
            </button>
        </div>
    `;
    
    quickViewModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

window.closeQuickView = function() {
    quickViewModal.classList.remove('active');
    document.body.style.overflow = '';
}

// --- Theme Toggling ---
function toggleTheme() {
    if (document.body.getAttribute('data-theme') === 'dark') {
        document.body.removeAttribute('data-theme');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('auraTheme', 'light');
    } else {
        document.body.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('auraTheme', 'dark');
    }
}

function checkTheme() {
    const savedTheme = localStorage.getItem('auraTheme');
    // Check system preference if no saved theme
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.body.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
}

// Add CSS for dynamic animations
const style = document.createElement('style');
style.innerHTML = `
    @keyframes bounce {
        0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
        40% { transform: translateY(-8px); }
        60% { transform: translateY(-4px); }
    }
    .bounce {
        animation: bounce 0.4s;
    }
    #cart-count, #wishlist-count {
        transition: transform 0.2s ease;
    }
`;
document.head.appendChild(style);

// --- Run Initialization on DOM Load ---
document.addEventListener('DOMContentLoaded', init);
