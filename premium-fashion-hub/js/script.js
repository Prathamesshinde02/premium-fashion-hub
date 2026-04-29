/* ==========================================================================
   Fashion Premium Fashion - Application Logic
   ========================================================================== */

// --- Product Data ---
const products = [
    {
        id: 1,
        brand: "Fashion Exclusive",
        title: "Monochrome Trench Coat",
        price: 500.00,
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        collection: "women",
        category: "trousers" // Just putting it somewhere, or maybe coats isn't a category requested, I'll change it to shirts
    },
    {
        id: 2,
        brand: "Minimalist Edit",
        title: "Structured Silk Blazer",
        price: 1500.00,
        image: "assets/blazer.png",
        collection: "women",
        category: "shirts"
    },
    {
        id: 3,
        brand: "Essentials",
        title: "Pleated Wide-Leg Trousers",
        price: 500.00,
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        collection: "women",
        category: "trousers"
    },
    {
        id: 4,
        brand: "Fashion Exclusive",
        title: "Avant-Garde Knit Sweater",
        price: 1000.00,
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        collection: "men",
        category: "t-shirts"
    },
    {
        id: 5,
        brand: "Urban Basics",
        title: "Classic Denim Jeans",
        price: 2000.00,
        image: "assets/mens_jeans.png",
        collection: "men",
        category: "jeans"
    },
    {
        id: 6,
        brand: "Active Gear",
        title: "Performance Joggers",
        price: 2500.00,
        image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        collection: "men",
        category: "joggers"
    },
    {
        id: 7,
        brand: "Summer Edit",
        title: "Linen Blend Shorts",
        price: 650.00,
        image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        collection: "men",
        category: "shorts"
    },
    {
        id: 8,
        brand: "Kids Essentials",
        title: "Graphic Cotton T-Shirt",
        price: 350.00,
        image: "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        collection: "kids",
        category: "t-shirts"
    },
    {
        id: 9,
        brand: "Kids Play",
        title: "Comfort Stretch Jeans",
        price: 450.00,
        image: "assets/jeans.png",
        collection: "kids",
        category: "jeans"
    },
    {
        id: 10,
        brand: "Fashion Exclusive",
        title: "Oversized Cotton Shirt",
        price: 1500.00,
        image: "assets/shirt.png",
        collection: "women",
        category: "shirts"
    },
    {
        id: 11,
        brand: "Urban Basics",
        title: "Cargo Joggers",
        price: 950.00,
        image: "https://images.unsplash.com/photo-1517423568366-8b83523034fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        collection: "women",
        category: "joggers"
    },
    {
        id: 12,
        brand: "Kids Summer",
        title: "Denim Shorts",
        price: 800.00,
        image: "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        collection: "kids",
        category: "shorts"
    }
];

// --- State ---
let cart = [];

// --- DOM Elements ---
const productGrid = document.getElementById('product-grid');
const cartToggle = document.getElementById('cart-toggle');
const closeCartBtn = document.getElementById('close-cart');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const emptyCartMsg = document.getElementById('empty-cart-msg');
const cartTotalEl = document.getElementById('cart-total-price');
const cartCountEls = document.querySelectorAll('.cart-count');
const startShoppingBtn = document.getElementById('start-shopping-btn');
const cartCheckoutBtn = document.getElementById('cart-checkout-btn');
const checkoutModal = document.getElementById('checkout-modal');
const checkoutOverlay = document.getElementById('checkout-overlay');
const closeCheckoutBtn = document.getElementById('close-checkout');
const checkoutTotalPriceEl = document.getElementById('checkout-total-price');
const checkoutForm = document.getElementById('checkout-form');
const paymentOptions = document.querySelectorAll('input[name="payment"]');
const cardDetailsSection = document.getElementById('card-details');

// Login Elements
const loginToggle = document.getElementById('login-toggle');
const loginModal = document.getElementById('login-modal');
const loginOverlay = document.getElementById('login-overlay');
const closeLoginBtn = document.getElementById('close-login');
const loginForm = document.getElementById('login-form');
const loginStep1 = document.getElementById('login-step-1');
const loginStep2 = document.getElementById('login-step-2');
const loginContinueBtn = document.getElementById('login-continue-btn');
const loginBackBtn = document.getElementById('login-back-btn');
const loginIdentifierInput = document.getElementById('login-identifier');
const sentToText = document.getElementById('sent-to-text');

// Search Elements
const searchToggle = document.getElementById('search-toggle');
const searchOverlay = document.getElementById('search-overlay');
const closeSearchBtn = document.getElementById('close-search');
const searchInput = document.getElementById('search-input');
const searchResultsGrid = document.getElementById('search-results');
const noSearchResultsMsg = document.getElementById('no-search-results');
// Filter Elements
const collectionGrid = document.getElementById('collection-grid');
const mainFilterBtns = document.querySelectorAll('.filter-group:not(.sub-filters) .filter-btn');
const subFilterBtns = document.querySelectorAll('.sub-filters .filter-btn');

let currentMainFilter = 'all';
let currentSubFilter = 'all';

// --- Functions ---

// 1. Render Products
function renderProducts(items, targetElement) {
    targetElement.innerHTML = '';

    if (items.length === 0) {
        targetElement.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No products found in this category.</p>';
        return;
    }

    items.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.title}" loading="lazy">
                <div class="product-overlay">
                    <button class="add-to-cart-btn" data-id="${product.id}">Add to Bag</button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-brand">${product.brand}</div>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
            </div>
        `;
        targetElement.appendChild(productCard);
    });

    // Add event listeners to new buttons in this specific grid
    targetElement.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            addToCart(productId);
            openCart(); // Show cart when item added
        });
    });
}

function updateCollectionGrid() {
    let filteredProducts = products;

    if (currentMainFilter !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.collection === currentMainFilter);
    }

    if (currentSubFilter !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === currentSubFilter);
    }

    if (collectionGrid) {
        renderProducts(filteredProducts, collectionGrid);
    }
}

// 2. Cart Interactions
function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// 3. Cart Logic
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCartUI();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

function updateCartUI() {
    // Update Counts
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountEls.forEach(el => el.textContent = totalItems);

    // Update Total Price
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalEl.textContent = `$${totalPrice.toFixed(2)}`;
    if (checkoutTotalPriceEl) {
        checkoutTotalPriceEl.textContent = `$${totalPrice.toFixed(2)}`;
    }

    // Render Items
    if (cart.length === 0) {
        // We have to clear other items and show empty message
        const itemsHTML = Array.from(cartItemsContainer.children).filter(child => child.id !== 'empty-cart-msg');
        itemsHTML.forEach(item => item.remove());
        emptyCartMsg.style.display = 'flex';
    } else {
        emptyCartMsg.style.display = 'none';

        // Remove existing cart items but keep the empty message hidden
        const itemsHTML = Array.from(cartItemsContainer.children).filter(child => child.id !== 'empty-cart-msg');
        itemsHTML.forEach(item => item.remove());

        cart.forEach(item => {
            const cartItemEl = document.createElement('div');
            cartItemEl.classList.add('cart-item');
            cartItemEl.innerHTML = `
                <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-details">
                    <div>
                        <div class="cart-item-title">${item.title}</div>
                        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    </div>
                    <div class="cart-item-controls">
                        <div class="qty-controls">
                            <button class="qty-btn dec" data-id="${item.id}">-</button>
                            <span>${item.quantity}</span>
                            <button class="qty-btn inc" data-id="${item.id}">+</button>
                        </div>
                        <button class="remove-btn" data-id="${item.id}">Remove</button>
                    </div>
                </div>
            `;
            cartItemsContainer.appendChild(cartItemEl);
        });

        // Add event listeners to new cart item buttons
        document.querySelectorAll('.qty-btn.inc').forEach(btn => {
            btn.addEventListener('click', (e) => updateQuantity(parseInt(e.target.getAttribute('data-id')), 1));
        });
        document.querySelectorAll('.qty-btn.dec').forEach(btn => {
            btn.addEventListener('click', (e) => updateQuantity(parseInt(e.target.getAttribute('data-id')), -1));
        });
        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => removeFromCart(parseInt(e.target.getAttribute('data-id'))));
        });
    }
}

// 4. Checkout Logic
function openCheckout() {
    if (cart.length === 0) return; // Prevent empty checkout
    closeCart();
    checkoutModal.classList.add('active');
    checkoutOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCheckout() {
    checkoutModal.classList.remove('active');
    checkoutOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// 5. Login Logic
function openLogin() {
    loginModal.classList.add('active');
    loginOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLogin() {
    loginModal.classList.remove('active');
    loginOverlay.classList.remove('active');
    document.body.style.overflow = '';

    // Reset login form after a short delay so the closing animation finishes first
    setTimeout(() => {
        if (loginForm) loginForm.reset();
        if (loginStep1) loginStep1.style.display = 'block';
        if (loginStep2) loginStep2.style.display = 'none';
    }, 300);
}

// 6. Search Logic
function openSearch() {
    searchOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => searchInput.focus(), 100);
    // Render all products initially or leave blank
    renderProducts(products, searchResultsGrid);
    noSearchResultsMsg.style.display = 'none';
}

function closeSearch() {
    searchOverlay.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => {
        searchInput.value = '';
        searchResultsGrid.innerHTML = '';
    }, 300);
}

function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    if (!query) {
        renderProducts(products, searchResultsGrid);
        noSearchResultsMsg.style.display = 'none';
        return;
    }

    const filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );

    renderProducts(filteredProducts, searchResultsGrid);

    if (filteredProducts.length === 0) {
        noSearchResultsMsg.style.display = 'block';
    } else {
        noSearchResultsMsg.style.display = 'none';
    }
}

// --- Event Listeners ---
document.addEventListener('DOMContentLoaded', () => {
    // Initial Render
    // Featured products (maybe just show first 4)
    if (productGrid) {
        renderProducts(products.slice(0, 4), productGrid);
    }
    // Collection grid
    updateCollectionGrid();

    updateCartUI();

    // Filter Listeners
    mainFilterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Update active class
            mainFilterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');

            // Update filter and re-render
            currentMainFilter = e.target.getAttribute('data-filter');
            updateCollectionGrid();
        });
    });

    subFilterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Update active class
            subFilterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');

            // Update filter and re-render
            currentSubFilter = e.target.getAttribute('data-category');
            updateCollectionGrid();
        });
    });

    cartToggle.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    startShoppingBtn.addEventListener('click', () => {
        closeCart();
        document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
    });

    // Checkout interactions
    if (cartCheckoutBtn) {
        cartCheckoutBtn.addEventListener('click', openCheckout);
    }
    if (closeCheckoutBtn) {
        closeCheckoutBtn.addEventListener('click', closeCheckout);
    }
    if (checkoutOverlay) {
        checkoutOverlay.addEventListener('click', closeCheckout);
    }

    // Payment method toggle logic
    paymentOptions.forEach(option => {
        option.addEventListener('change', (e) => {
            if (e.target.value === 'card') {
                cardDetailsSection.style.display = 'block';
                // Make card fields required
                document.getElementById('card-num').setAttribute('required', 'true');
                document.getElementById('expiry').setAttribute('required', 'true');
                document.getElementById('cvv').setAttribute('required', 'true');
            } else {
                cardDetailsSection.style.display = 'none';
                // Remove required from card fields
                document.getElementById('card-num').removeAttribute('required');
                document.getElementById('expiry').removeAttribute('required');
                document.getElementById('cvv').removeAttribute('required');
            }
        });
    });

    // Handle order submission
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real app, process payment here
            alert('Order placed successfully! Thank you for shopping with Fashion.');
            cart = []; // Empty cart
            updateCartUI();
            closeCheckout();
            checkoutForm.reset();
            // Reset to card details view
            document.querySelector('input[name="payment"][value="card"]').checked = true;
            cardDetailsSection.style.display = 'block';
        });
    }

    // Login interactions
    if (loginToggle) {
        loginToggle.addEventListener('click', openLogin);
    }
    if (closeLoginBtn) {
        closeLoginBtn.addEventListener('click', closeLogin);
    }
    if (loginOverlay) {
        loginOverlay.addEventListener('click', closeLogin);
    }

    // Login Form Logic
    if (loginContinueBtn) {
        loginContinueBtn.addEventListener('click', () => {
            const identifier = loginIdentifierInput.value.trim();
            if (identifier) {
                sentToText.textContent = identifier;
                loginStep1.style.display = 'none';
                loginStep2.style.display = 'block';
            } else {
                alert('Please enter a valid mobile number or email address.');
            }
        });
    }

    if (loginBackBtn) {
        loginBackBtn.addEventListener('click', () => {
            loginStep2.style.display = 'none';
            loginStep1.style.display = 'block';
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Logged in successfully!');
            closeLogin();
        });
    }

    // Search Interactions
    if (searchToggle) {
        searchToggle.addEventListener('click', openSearch);
    }
    if (closeSearchBtn) {
        closeSearchBtn.addEventListener('click', closeSearch);
    }
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }

    // Close search if clicking outside the container
    if (searchOverlay) {
        searchOverlay.addEventListener('click', (e) => {
            if (e.target === searchOverlay) {
                closeSearch();
            }
        });
    }
});
