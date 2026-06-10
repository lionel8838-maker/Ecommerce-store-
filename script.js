/* ============================================================
   NOVA Store — script.js
   Handles: Products, Cart, Wishlist, Auth, Orders,
            Search, Filter, Sort, Dark Mode, Toasts, Modals
   ============================================================ */

/* ======================== PRODUCT DATA ======================== */
const PRODUCTS = [
  {
    id: 1,
    name: "ProMax Wireless Headphones",
    category: "Electronics",
    price: 149.99,
    oldPrice: 199.99,
    emoji: "🎧",
    rating: 4.8,
    reviews: 312,
    description: "Premium over-ear wireless headphones with 40-hour battery life, active noise cancellation, and lossless audio via Bluetooth 5.3. Foldable design with memory foam ear cushions.",
    fullDescription: "Experience studio-quality sound anywhere with ProMax Wireless Headphones. Featuring 40mm custom-tuned drivers, adaptive active noise cancellation, and a 40-hour battery, these headphones deliver an immersive listening experience. The Bluetooth 5.3 connection ensures stable, lag-free audio while the ergonomic foldable design makes them perfect for travel. Includes quick-charge (10 min = 3 hours) and wired mode for ultimate flexibility."
  },
  {
    id: 2,
    name: "UltraSlim Smart Watch",
    category: "Electronics",
    price: 229.00,
    oldPrice: 279.00,
    emoji: "⌚",
    rating: 4.6,
    reviews: 198,
    description: "1.9\" AMOLED always-on display, GPS, heart rate monitor, SpO2, sleep tracking, and 7-day battery. Water resistant to 50m.",
    fullDescription: "Stay connected and healthy with the UltraSlim Smart Watch. The stunning 1.9\" AMOLED always-on display delivers crisp visuals even in direct sunlight. Built-in GPS accurately tracks outdoor activities while the 24/7 heart rate and SpO2 monitoring keep tabs on your wellness. With 7-day battery life, 100+ workout modes, and 50m water resistance, it's your perfect all-day companion."
  },
  {
    id: 3,
    name: "Velocity Running Shoes",
    category: "Sports",
    price: 89.95,
    oldPrice: 119.95,
    emoji: "👟",
    rating: 4.7,
    reviews: 455,
    description: "Lightweight mesh upper with responsive foam midsole. Breathable, anti-slip outsole. Designed for road and trail running.",
    fullDescription: "Break your personal best with Velocity Running Shoes. The engineered mesh upper provides targeted ventilation while the 3D heel counter locks in your foot for stability at every stride. The responsive ReactFoam midsole absorbs impact and returns energy with each step. A durable carbon-rubber outsole delivers traction on both wet and dry surfaces. Available in sizes 6–14."
  },
  {
    id: 4,
    name: "CloudSoft Linen Shirt",
    category: "Fashion",
    price: 54.00,
    oldPrice: null,
    emoji: "👔",
    rating: 4.5,
    reviews: 88,
    description: "100% premium linen. Relaxed fit with a breathable open-weave construction. Perfect for summer or layering.",
    fullDescription: "The CloudSoft Linen Shirt is crafted from 100% premium European linen, known for its natural breathability and strength. The relaxed fit makes it ideal for casual outings or beach days, while the tailored collar gives it a polished edge. Available in six seasonal colours. Machine washable; softens beautifully with every wash. Sustainably sourced and ethically made."
  },
  {
    id: 5,
    name: "Neon RGB Mechanical Keyboard",
    category: "Electronics",
    price: 119.00,
    oldPrice: 149.00,
    emoji: "⌨️",
    rating: 4.9,
    reviews: 621,
    description: "Full-size TKL layout, hot-swap switches, per-key RGB, detachable USB-C cable, and aluminium top plate.",
    fullDescription: "Elevate your setup with the Neon RGB Mechanical Keyboard. Hot-swappable sockets let you swap between Red, Brown, or Blue switches without soldering. Per-key RGB illumination features 16 lighting effects via dedicated software. The CNC-machined aluminium top plate dampens vibration for a premium typing feel, while the detachable braided USB-C cable keeps your desk tidy. Compatible with Windows, macOS, and Linux."
  },
  {
    id: 6,
    name: "Bamboo Desk Organiser",
    category: "Home",
    price: 38.50,
    oldPrice: null,
    emoji: "🗂️",
    rating: 4.4,
    reviews: 133,
    description: "Sustainably sourced bamboo with 6 compartments. Fits pens, devices, notepads. Natural finish, eco-friendly.",
    fullDescription: "Declutter your workspace with the Bamboo Desk Organiser. Six thoughtfully sized compartments hold everything from notebooks and tablets to pens and charging cables. Made from sustainably harvested Moso bamboo — one of the fastest-growing plants on Earth — each organiser is finished with a food-safe natural lacquer for durability. The lightweight design makes it easy to rearrange, and the natural grain means every piece is unique."
  },
  {
    id: 7,
    name: "4K Mini Projector",
    category: "Electronics",
    price: 319.00,
    oldPrice: 399.00,
    emoji: "📽️",
    rating: 4.6,
    reviews: 274,
    description: "800 ANSI lumens, 4K support, built-in Android 11, Wi-Fi & Bluetooth. Projects up to 150\" screen. Compact and portable.",
    fullDescription: "Turn any wall into a cinema with the 4K Mini Projector. With 800 ANSI lumens and native 1080p (4K input supported), it delivers sharp, vivid images up to 150\" diagonal. Android 11 OS gives you direct access to streaming apps, while dual-band Wi-Fi and Bluetooth 5.0 ensure fast, stable connections. The built-in 10W Dolby speaker provides surprisingly rich sound. At just 0.9 kg, it's the perfect portable entertainment hub."
  },
  {
    id: 8,
    name: "Yoga & Fitness Mat Pro",
    category: "Sports",
    price: 45.00,
    oldPrice: 59.00,
    emoji: "🧘",
    rating: 4.8,
    reviews: 389,
    description: "6mm thick TPE foam, non-slip textured surface, alignment lines, carry strap. Eco-friendly, odour-free.",
    fullDescription: "The Yoga & Fitness Mat Pro offers the perfect blend of cushioning and grip for any practice. The 6mm TPE foam layer protects joints during high-impact exercises while the textured double-sided surface — fine grip on top, strong grip on the bottom — prevents sliding on any floor. Alignment guide lines help beginners learn positioning. Lightweight at 1.1 kg with a carry strap included. Free of PVC, latex, and harmful plasticisers."
  },
  {
    id: 9,
    name: "Ceramic Pour-Over Coffee Set",
    category: "Home",
    price: 62.00,
    oldPrice: null,
    emoji: "☕",
    rating: 4.9,
    reviews: 207,
    description: "Handcrafted ceramic dripper + carafe + two mugs. Dishwasher safe. A complete pour-over brewing kit.",
    fullDescription: "Start every morning right with the Ceramic Pour-Over Coffee Set. The hand-crafted dripper features a spiral ribbed interior that promotes even extraction and a full-bodied cup. The matching 600ml carafe has a heat-resistant borosilicate glass insert so you can monitor your brew. Includes two 280ml mugs. The matte black glaze is lead-free and food-safe. All pieces are dishwasher and microwave safe, making clean-up effortless."
  },
  {
    id: 10,
    name: "Packable Puffer Jacket",
    category: "Fashion",
    price: 98.00,
    oldPrice: 135.00,
    emoji: "🧥",
    rating: 4.7,
    reviews: 302,
    description: "Lightweight 650-fill down, packs into its own pocket, water-resistant shell. Warm to -10°C. Perfect for travel.",
    fullDescription: "Beat the cold without the bulk with the Packable Puffer Jacket. Filled with 650-fill ethically sourced down, it traps heat efficiently while remaining featherlight. The DWR-treated ripstop nylon shell repels light rain and wind. When not in use, it stuffs into its own zip pocket to the size of a water bottle — ideal for travel. Available in 6 colours. Machine washable. Warm and comfortable down to -10°C."
  }
];

/* ======================== STATE ======================== */
let cart     = JSON.parse(localStorage.getItem('nova_cart'))     || [];
let wishlist = JSON.parse(localStorage.getItem('nova_wishlist')) || [];
let orders   = JSON.parse(localStorage.getItem('nova_orders'))  || [];
let users    = JSON.parse(localStorage.getItem('nova_users'))   || [];
let currentUser = JSON.parse(localStorage.getItem('nova_currentUser')) || null;

let filteredProducts = [...PRODUCTS]; // Current view (after filter/sort/search)
let currentCategory  = 'all';
let currentSearch    = '';
let currentSort      = 'default';

/* ======================== INIT ======================== */
document.addEventListener('DOMContentLoaded', () => {
  // Restore theme
  const savedTheme = localStorage.getItem('nova_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  renderProducts();
  updateCartBadge();
  updateWishlistBadge();
  updateAuthNav();

  // Search input listener
  document.getElementById('searchInput').addEventListener('input', handleSearch);

  // Close user dropdown on outside click
  document.addEventListener('click', (e) => {
    const menu = document.getElementById('userDropdown');
    const btn  = document.getElementById('userAvatarBtn');
    if (menu && !menu.contains(e.target) && e.target !== btn) {
      menu.classList.remove('open');
    }
  });
});

/* ======================== SECTION NAVIGATION ======================== */
/**
 * Show only the requested section, hide others.
 * @param {string} name - 'home' | 'auth' | 'wishlist' | 'orders'
 */
function showSection(name) {
  ['home','auth','wishlist','orders'].forEach(s => {
    const el = document.getElementById(`section-${s}`);
    if (el) el.style.display = (s === name) ? '' : 'none';
  });

  // Populate dynamic sections
  if (name === 'wishlist') renderWishlist();
  if (name === 'orders')   renderOrders();

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ======================== THEME ======================== */
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('nova_theme', next);
  updateThemeIcon(next);
}

function updateThemeIcon(theme) {
  document.getElementById('themeIcon').textContent = theme === 'dark' ? '☀️' : '🌙';
}

/* ======================== MOBILE MENU ======================== */
function toggleMobileMenu() {
  const menu  = document.getElementById('mobileMenu');
  const burge = document.getElementById('hamburger');
  menu.classList.toggle('open');
  burge.classList.toggle('open');
}

function closeMobileMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}

/* ======================== SEARCH ======================== */
function handleSearch(e) {
  currentSearch = e.target.value.trim().toLowerCase();
  const clearBtn = document.getElementById('searchClear');
  if (currentSearch.length > 0) {
    clearBtn.classList.add('visible');
  } else {
    clearBtn.classList.remove('visible');
  }
  applyFilters();
}

function clearSearch() {
  document.getElementById('searchInput').value = '';
  currentSearch = '';
  document.getElementById('searchClear').classList.remove('visible');
  applyFilters();
}

/* ======================== CATEGORY FILTER ======================== */
function filterCategory(category) {
  currentCategory = category;

  // Update active tab
  document.querySelectorAll('.cat-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.cat === category);
  });

  // Show home section if navigating via footer/mobile
  showSection('home');
  applyFilters();

  // Scroll to products
  setTimeout(() => {
    const el = document.getElementById('products-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, 100);
}

/* ======================== SORT ======================== */
function sortProducts(value) {
  currentSort = value;
  applyFilters();
}

/* ======================== APPLY FILTERS ======================== */
/**
 * Combines search, category filter, and sort, then re-renders.
 */
function applyFilters() {
  let result = [...PRODUCTS];

  // Category filter
  if (currentCategory !== 'all') {
    result = result.filter(p => p.category === currentCategory);
  }

  // Search filter
  if (currentSearch) {
    result = result.filter(p =>
      p.name.toLowerCase().includes(currentSearch) ||
      p.description.toLowerCase().includes(currentSearch) ||
      p.category.toLowerCase().includes(currentSearch)
    );
  }

  // Sort
  switch (currentSort) {
    case 'price-asc':  result.sort((a, b) => a.price - b.price);       break;
    case 'price-desc': result.sort((a, b) => b.price - a.price);       break;
    case 'name-asc':   result.sort((a, b) => a.name.localeCompare(b.name)); break;
    default: break; // Keep insertion order (featured)
  }

  filteredProducts = result;
  renderProducts();
}

/* ======================== RENDER PRODUCTS ======================== */
function renderProducts() {
  const grid   = document.getElementById('productGrid');
  const empty  = document.getElementById('emptyState');
  const count  = document.getElementById('productCount');

  grid.innerHTML = '';

  if (filteredProducts.length === 0) {
    empty.style.display = 'flex';
    count.textContent   = '0 products';
    return;
  }
  empty.style.display = 'none';
  count.textContent   = `${filteredProducts.length} product${filteredProducts.length > 1 ? 's' : ''}`;

  filteredProducts.forEach(product => {
    grid.appendChild(createProductCard(product));
  });
}

/**
 * Create a product card DOM element.
 * @param {Object} product
 * @param {boolean} showRemoveWishlist - Show "Remove" button instead of wishlist heart
 * @returns {HTMLElement}
 */
function createProductCard(product, showRemoveWishlist = false) {
  const isWishlisted = wishlist.includes(product.id);
  const card         = document.createElement('div');
  card.className     = 'product-card';

  const starsHtml = renderStars(product.rating);
  const oldPriceHtml = product.oldPrice
    ? `<span class="price-old">$${product.oldPrice.toFixed(2)}</span>`
    : '';

  card.innerHTML = `
    <span class="card-badge">${product.category}</span>
    <button class="card-wishlist ${isWishlisted ? 'active' : ''}"
            onclick="toggleWishlist(${product.id}, this)"
            title="${isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}">
      ${isWishlisted ? '♥' : '♡'}
    </button>
    <div class="card-img" onclick="openProductModal(${product.id})">
      ${product.emoji}
    </div>
    <div class="card-body">
      <span class="card-category">${product.category}</span>
      <h3 class="card-name">${product.name}</h3>
      <p class="card-desc">${product.description}</p>
      <div class="card-rating">
        <span class="stars">${starsHtml}</span>
        <span>${product.rating} (${product.reviews})</span>
      </div>
      <div class="card-price">
        $${product.price.toFixed(2)} ${oldPriceHtml}
      </div>
    </div>
    <div class="card-actions">
      <button class="btn btn-outline" onclick="openProductModal(${product.id})">Details</button>
      <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
    </div>
  `;
  return card;
}

/** Generate filled/half/empty star HTML from a rating (0-5). */
function renderStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    html += i <= Math.round(rating) ? '★' : '☆';
  }
  return html;
}

/* ======================== PRODUCT MODAL ======================== */
function openProductModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const isWishlisted = wishlist.includes(product.id);
  const oldPriceHtml = product.oldPrice
    ? `<span class="price-old">$${product.oldPrice.toFixed(2)}</span>` : '';

  document.getElementById('productModalContent').innerHTML = `
    <div class="modal-img">${product.emoji}</div>
    <div class="modal-info">
      <span class="modal-category">${product.category}</span>
      <h2 class="modal-name">${product.name}</h2>
      <div class="card-rating">
        <span class="stars">${renderStars(product.rating)}</span>
        <span>${product.rating} · ${product.reviews} reviews</span>
      </div>
      <p class="modal-price">$${product.price.toFixed(2)} ${oldPriceHtml}</p>
      <p class="modal-desc">${product.fullDescription}</p>
      <div class="modal-actions">
        <button class="btn btn-outline" onclick="toggleWishlist(${product.id}, this); updateWishlistBtnInModal(${product.id})">
          ${isWishlisted ? '♥ Wishlisted' : '♡ Wishlist'}
        </button>
        <button class="btn btn-primary" onclick="addToCart(${product.id})">
          Add to Cart
        </button>
      </div>
    </div>
  `;

  const overlay = document.getElementById('productModalOverlay');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeProductModal(e) {
  if (e.target === document.getElementById('productModalOverlay')) {
    closeProductModalDirect();
  }
}
function closeProductModalDirect() {
  document.getElementById('productModalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

function updateWishlistBtnInModal(productId) {
  // Refresh modal wishlist button text after toggling
  const isWishlisted = wishlist.includes(productId);
  const btns = document.querySelectorAll('.modal-actions .btn-outline');
  if (btns[0]) {
    btns[0].textContent = isWishlisted ? '♥ Wishlisted' : '♡ Wishlist';
  }
}

/* ======================== CART ======================== */

/** Toggle the cart drawer open/closed. */
function toggleCart() {
  const drawer  = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  const isOpen  = drawer.classList.contains('open');

  if (isOpen) {
    drawer.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  } else {
    renderCart();
    drawer.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

/**
 * Add a product to the cart (or increase qty if already present).
 * @param {number} productId
 */
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
    showToast(`${product.name} quantity updated!`, 'success');
  } else {
    cart.push({ id: productId, qty: 1 });
    showToast(`${product.name} added to cart!`, 'success');
  }

  saveCart();
  updateCartBadge();
  renderCart(); // Re-render if drawer is open
}

/**
 * Remove a product from the cart entirely.
 * @param {number} productId
 */
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartBadge();
  renderCart();
}

/**
 * Change quantity of a cart item.
 * @param {number} productId
 * @param {number} delta - +1 or -1
 */
function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
  } else {
    saveCart();
    renderCart();
  }
  updateCartBadge();
}

/** Empty the entire cart. */
function clearCart() {
  if (!cart.length) return;
  if (confirm('Remove all items from your cart?')) {
    cart = [];
    saveCart();
    updateCartBadge();
    renderCart();
    showToast('Cart cleared.', 'success');
  }
}

/** Persist cart to localStorage. */
function saveCart() {
  localStorage.setItem('nova_cart', JSON.stringify(cart));
}

/** Update the cart badge count in the navbar. */
function updateCartBadge() {
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cartBadge').textContent = total;
}

/** Render all cart items and totals inside the cart drawer. */
function renderCart() {
  const body   = document.getElementById('cartBody');
  const footer = document.getElementById('cartFooter');

  if (cart.length === 0) {
    body.innerHTML = `
      <div class="cart-empty">
        <div class="empty-icon">🛒</div>
        <h4>Your cart is empty</h4>
        <p style="font-size:0.83rem;color:var(--text-muted);margin-top:6px;">
          Add products to get started.
        </p>
      </div>
    `;
    footer.innerHTML = '';
    return;
  }

  // Render items
  body.innerHTML = cart.map(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    if (!product) return '';
    const subtotal = (product.price * item.qty).toFixed(2);
    return `
      <div class="cart-item">
        <div class="cart-item-img">${product.emoji}</div>
        <div class="cart-item-info">
          <p class="cart-item-name">${product.name}</p>
          <p class="cart-item-price">$${subtotal}</p>
          <div class="cart-item-controls">
            <button class="qty-btn" onclick="changeQty(${product.id}, -1)">−</button>
            <span class="qty-value">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${product.id}, 1)">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${product.id})" title="Remove">✕</button>
      </div>
    `;
  }).join('');

  // Calculate totals
  const subtotal = cart.reduce((sum, item) => {
    const product = PRODUCTS.find(p => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
  const shipping = subtotal > 0 ? (subtotal >= 100 ? 0 : 9.99) : 0;
  const total    = subtotal + shipping;

  footer.innerHTML = `
    <div class="cart-summary">
      <div class="summary-row">
        <span>Subtotal</span>
        <span>$${subtotal.toFixed(2)}</span>
      </div>
      <div class="summary-row">
        <span>Shipping</span>
        <span>${shipping === 0 ? '<span style="color:var(--success)">Free</span>' : '$' + shipping.toFixed(2)}</span>
      </div>
      <div class="summary-row total">
        <span>Total</span>
        <span class="total-amount">$${total.toFixed(2)}</span>
      </div>
    </div>
    <div class="cart-actions-btns">
      <button class="btn btn-outline btn-sm" onclick="clearCart()">Clear Cart</button>
      <button class="btn btn-primary" onclick="openCheckout()">Checkout →</button>
    </div>
  `;
}

/* ======================== WISHLIST ======================== */

/**
 * Toggle a product in/out of the wishlist.
 * @param {number} productId
 * @param {HTMLElement} btn - The heart button element
 */
function toggleWishlist(productId, btn) {
  const idx = wishlist.indexOf(productId);
  if (idx === -1) {
    wishlist.push(productId);
    btn.textContent = '♥';
    btn.classList.add('active');
    const product = PRODUCTS.find(p => p.id === productId);
    showToast(`${product.name} added to wishlist!`, 'success');
  } else {
    wishlist.splice(idx, 1);
    btn.textContent = '♡';
    btn.classList.remove('active');
    showToast('Removed from wishlist.', 'success');
  }
  localStorage.setItem('nova_wishlist', JSON.stringify(wishlist));
  updateWishlistBadge();
}

function updateWishlistBadge() {
  document.getElementById('wishlistBadge').textContent = wishlist.length;
}

function renderWishlist() {
  const grid  = document.getElementById('wishlistGrid');
  const empty = document.getElementById('wishlistEmpty');

  grid.innerHTML = '';

  if (wishlist.length === 0) {
    empty.style.display = 'flex';
    return;
  }
  empty.style.display = 'none';

  wishlist.forEach(id => {
    const product = PRODUCTS.find(p => p.id === id);
    if (product) grid.appendChild(createProductCard(product));
  });
}

/* ======================== AUTH ======================== */

function switchAuthTab(tab) {
  const isLogin = tab === 'login';
  document.getElementById('loginForm').style.display    = isLogin ? '' : 'none';
  document.getElementById('registerForm').style.display = isLogin ? 'none' : '';
  document.getElementById('loginTab').classList.toggle('active', isLogin);
  document.getElementById('registerTab').classList.toggle('active', !isLogin);
}

/**
 * Handle login form submission.
 * Looks up user in localStorage, validates password.
 */
function loginUser(e) {
  e.preventDefault();
  clearFieldErrors(['loginEmail', 'loginPassword']);

  const email = document.getElementById('loginEmail').value.trim();
  const pass  = document.getElementById('loginPassword').value;
  let valid   = true;

  if (!validateEmail(email)) {
    setFieldError('loginEmail', 'loginEmailErr', 'Enter a valid email address.');
    valid = false;
  }
  if (pass.length < 6) {
    setFieldError('loginPassword', 'loginPassErr', 'Password must be at least 6 characters.');
    valid = false;
  }
  if (!valid) return;

  const user = users.find(u => u.email === email && u.password === pass);
  if (!user) {
    showFormMsg('loginMsg', 'Invalid email or password.', 'error');
    return;
  }

  // Save current session
  currentUser = { name: user.name, email: user.email };
  localStorage.setItem('nova_currentUser', JSON.stringify(currentUser));
  updateAuthNav();
  showToast(`Welcome back, ${user.name}! 👋`, 'success');
  showSection('home');
}

/**
 * Handle registration form submission.
 * Saves new user to localStorage users array.
 */
function registerUser(e) {
  e.preventDefault();
  clearFieldErrors(['regName', 'regEmail', 'regPassword', 'regConfirm']);

  const name    = document.getElementById('regName').value.trim();
  const email   = document.getElementById('regEmail').value.trim();
  const pass    = document.getElementById('regPassword').value;
  const confirm = document.getElementById('regConfirm').value;
  let valid     = true;

  if (name.length < 2) {
    setFieldError('regName', 'regNameErr', 'Enter your full name.');
    valid = false;
  }
  if (!validateEmail(email)) {
    setFieldError('regEmail', 'regEmailErr', 'Enter a valid email address.');
    valid = false;
  }
  if (pass.length < 6) {
    setFieldError('regPassword', 'regPassErr', 'Password must be at least 6 characters.');
    valid = false;
  }
  if (pass !== confirm) {
    setFieldError('regConfirm', 'regConfirmErr', 'Passwords do not match.');
    valid = false;
  }
  if (!valid) return;

  if (users.find(u => u.email === email)) {
    showFormMsg('registerMsg', 'An account with this email already exists.', 'error');
    return;
  }

  users.push({ name, email, password: pass });
  localStorage.setItem('nova_users', JSON.stringify(users));

  showFormMsg('registerMsg', '🎉 Account created! Signing you in…', 'success');
  setTimeout(() => {
    currentUser = { name, email };
    localStorage.setItem('nova_currentUser', JSON.stringify(currentUser));
    updateAuthNav();
    showToast(`Welcome to NOVA, ${name}! 🎉`, 'success');
    showSection('home');
  }, 1200);
}

function logoutUser() {
  currentUser = null;
  localStorage.removeItem('nova_currentUser');
  updateAuthNav();
  showToast('You have been signed out.', 'success');
  showSection('home');
}

function updateAuthNav() {
  const authNav = document.getElementById('authNav');
  const userNav = document.getElementById('userNav');

  if (currentUser) {
    authNav.style.display = 'none';
    userNav.style.display = '';
    document.getElementById('userInitial').textContent = currentUser.name.charAt(0).toUpperCase();
  } else {
    authNav.style.display = '';
    userNav.style.display = 'none';
  }
}

function toggleUserMenu() {
  document.getElementById('userDropdown').classList.toggle('open');
}

/* ======================== CHECKOUT ======================== */

function openCheckout() {
  if (cart.length === 0) {
    showToast('Your cart is empty!', 'error');
    return;
  }

  // Pre-fill with current user data if logged in
  if (currentUser) {
    document.getElementById('chkName').value  = currentUser.name  || '';
    document.getElementById('chkEmail').value = currentUser.email || '';
  }

  // Populate mini order summary
  renderOrderSummaryMini();

  const overlay = document.getElementById('checkoutOverlay');
  overlay.classList.add('active');

  // Close cart drawer if open
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('active');
}

function renderOrderSummaryMini() {
  const container = document.getElementById('orderSummaryMini');
  const subtotal  = cart.reduce((sum, item) => {
    const product = PRODUCTS.find(p => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
  const shipping = subtotal >= 100 ? 0 : 9.99;
  const total    = subtotal + shipping;

  const itemsHtml = cart.map(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    return product ? `<span>• ${product.name} × ${item.qty}</span>` : '';
  }).join('');

  container.innerHTML = `
    ${itemsHtml}
    <strong>Total: $${total.toFixed(2)} ${shipping === 0 ? '(Free shipping)' : ''}</strong>
  `;
}

function closeCheckoutModal(e) {
  if (e.target === document.getElementById('checkoutOverlay')) {
    closeCheckoutModalDirect();
  }
}
function closeCheckoutModalDirect() {
  document.getElementById('checkoutOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

/**
 * Place the order: validate form, save to localStorage, show success.
 */
function placeOrder(e) {
  e.preventDefault();
  clearFieldErrors(['chkName', 'chkEmail', 'chkPhone', 'chkCity', 'chkAddress']);

  const name    = document.getElementById('chkName').value.trim();
  const email   = document.getElementById('chkEmail').value.trim();
  const phone   = document.getElementById('chkPhone').value.trim();
  const city    = document.getElementById('chkCity').value.trim();
  const address = document.getElementById('chkAddress').value.trim();
  let valid     = true;

  if (name.length < 2) {
    setFieldError('chkName', 'chkNameErr', 'Enter your full name.'); valid = false;
  }
  if (!validateEmail(email)) {
    setFieldError('chkEmail', 'chkEmailErr', 'Enter a valid email.'); valid = false;
  }
  if (phone.length < 7) {
    setFieldError('chkPhone', 'chkPhoneErr', 'Enter a valid phone number.'); valid = false;
  }
  if (city.length < 2) {
    setFieldError('chkCity', 'chkCityErr', 'Enter your city.'); valid = false;
  }
  if (address.length < 5) {
    setFieldError('chkAddress', 'chkAddressErr', 'Enter your delivery address.'); valid = false;
  }
  if (!valid) return;

  // Build order object
  const subtotal = cart.reduce((sum, item) => {
    const product = PRODUCTS.find(p => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
  const shipping = subtotal >= 100 ? 0 : 9.99;
  const total    = subtotal + shipping;

  const order = {
    id:       'ORD-' + Date.now(),
    date:     new Date().toLocaleDateString('en-US', { year:'numeric', month:'short', day:'numeric' }),
    customer: { name, email, phone, city, address },
    items:    cart.map(item => {
      const product = PRODUCTS.find(p => p.id === item.id);
      return { name: product.name, qty: item.qty, price: product.price };
    }),
    subtotal, shipping, total,
    status: 'Confirmed'
  };

  orders.unshift(order); // Newest first
  localStorage.setItem('nova_orders', JSON.stringify(orders));

  // Clear cart
  cart = [];
  saveCart();
  updateCartBadge();

  // Close checkout
  closeCheckoutModalDirect();

  // Show success
  showOrderSuccess(order);
  document.getElementById('checkoutForm').reset();
}

function showOrderSuccess(order) {
  document.getElementById('successMsg').textContent =
    `Thank you, ${order.customer.name}! Your order has been confirmed.`;

  document.getElementById('successDetails').innerHTML = `
    <strong>Order ID:</strong> ${order.id}<br>
    <strong>Date:</strong> ${order.date}<br>
    <strong>Total:</strong> $${order.total.toFixed(2)}<br>
    <strong>Delivery to:</strong> ${order.customer.address}, ${order.customer.city}
  `;

  document.getElementById('successOverlay').classList.add('active');
}

function closeSuccessModal() {
  document.getElementById('successOverlay').classList.remove('active');
  document.body.style.overflow = '';
  showSection('home');
}

/* ======================== ORDER HISTORY ======================== */
function renderOrders() {
  const list  = document.getElementById('ordersList');
  const empty = document.getElementById('ordersEmpty');

  if (orders.length === 0) {
    list.innerHTML   = '';
    empty.style.display = 'flex';
    return;
  }
  empty.style.display = 'none';

  list.innerHTML = orders.map(order => `
    <div class="order-card">
      <div class="order-header">
        <div>
          <p class="order-id">${order.id}</p>
          <p class="order-meta">📅 ${order.date} · ${order.customer.name}</p>
        </div>
        <span class="order-status">${order.status}</span>
      </div>
      <ul class="order-items">
        ${order.items.map(item => `<li>• ${item.name} × ${item.qty} — $${(item.price * item.qty).toFixed(2)}</li>`).join('')}
      </ul>
      <p class="order-total">Total: $${order.total.toFixed(2)}</p>
    </div>
  `).join('');
}

/* ======================== TOAST NOTIFICATIONS ======================== */

/**
 * Show a toast notification.
 * @param {string} message
 * @param {'success'|'error'|'info'} type
 */
function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  const icons     = { success: '✓', error: '✕', info: 'ℹ' };

  const toast     = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type] || '•'}</span><span>${message}</span>`;

  container.appendChild(toast);

  // Auto-remove after animation completes (3.2s)
  setTimeout(() => {
    if (toast.parentNode) toast.parentNode.removeChild(toast);
  }, 3200);
}

/* ======================== FORM VALIDATION HELPERS ======================== */

/** Basic email regex validation. */
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Show a field-level error.
 * @param {string} inputId
 * @param {string} errId
 * @param {string} message
 */
function setFieldError(inputId, errId, message) {
  const input = document.getElementById(inputId);
  const err   = document.getElementById(errId);
  if (input) input.classList.add('error');
  if (err)   err.textContent = message;
}

/** Clear all field errors for a list of input IDs. */
function clearFieldErrors(inputIds) {
  inputIds.forEach(id => {
    const input = document.getElementById(id);
    if (input) input.classList.remove('error');
  });
  // Clear error spans — find by pattern
  document.querySelectorAll('.field-error').forEach(el => el.textContent = '');
}

/**
 * Show a form-level message (success or error).
 * @param {string} msgId
 * @param {string} text
 * @param {'success'|'error'} type
 */
function showFormMsg(msgId, text, type) {
  const el = document.getElementById(msgId);
  if (!el) return;
  el.textContent  = text;
  el.className    = `form-msg ${type}`;
  el.style.display = 'block';
  setTimeout(() => { el.style.display = 'none'; }, 4000);
}

/* ======================== PASSWORD TOGGLE ======================== */
/**
 * Toggle a password field between text and password.
 * @param {string} inputId
 * @param {HTMLElement} btn
 */
function togglePass(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const isText    = input.type === 'text';
  input.type      = isText ? 'password' : 'text';
  btn.textContent = isText ? '👁' : '🙈';
}
