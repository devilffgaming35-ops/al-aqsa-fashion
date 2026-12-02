/* AL AQSA FASHION — Core Storefront, State, Cart, Wishlist & Admin Logic */

const CATEGORIES = ["Men's Fashion", "Women's Fashion", "Kids Fashion", "T-Shirts", "Shirts", "Pants", "Jeans", "Shoes", "Watches", "Accessories", "Bags"];

/* NOTE: index.html declares its own `const CATEGORY_IMAGES`, so this file
   assigns to window instead of re-declaring it (a second const would throw). */
window.CATEGORY_IMAGES = {
  "Men's Fashion": "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80",
  "Women's Fashion": "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80",
  "Kids Fashion": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=600&q=80",
  "T-Shirts": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
  "Shirts": "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80",
  "Pants": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&q=80",
  "Jeans": "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80",
  "Shoes": "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=600&q=80",
  "Watches": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
  "Accessories": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80",
  "Bags": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80"
};

const DEFAULT_PRODUCTS = [
  { id: 101, name: "Imperial Gold-Trimmed Tailored Blazer", category: "Men's Fashion", originalPrice: 240.00, discountPrice: 179.00, rating: 4.9, reviewsCount: 128, featured: true, newArrival: true, bestSeller: true, sizes: ["S", "M", "L", "XL"], colors: ["Obsidian Black", "Midnight Navy"], image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=80", description: "Precision-cut Italian wool blend blazer featuring subtle satin lapels, gold-trimmed pocket detailing and a flawless structured drape. The cornerstone of a modern luxury wardrobe." },
  { id: 102, name: "Sovereign Silk Evening Gown", category: "Women's Fashion", originalPrice: 320.00, discountPrice: 239.00, rating: 5.0, reviewsCount: 94, featured: true, newArrival: true, bestSeller: true, sizes: ["XS", "S", "M", "L"], colors: ["Champagne Gold", "Jet Black"], image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=80", description: "Floor-sweeping heavyweight mulberry silk evening dress with architectural draping, a sculpted bodice and hand-finished gold hardware. Made for grand entrances." },
  { id: 103, name: "Junior Royal Heritage Suit Set", category: "Kids Fashion", originalPrice: 110.00, discountPrice: 79.00, rating: 4.8, reviewsCount: 62, featured: false, newArrival: true, bestSeller: false, sizes: ["4Y", "6Y", "8Y", "10Y"], colors: ["Royal Navy", "Charcoal Grey"], image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=80", description: "A miniature three-piece heritage suit in breathable cotton-blend twill with a satin-lined blazer, tailored trousers and a matching bow tie. Comfort cut for little royals." },
  { id: 104, name: "Regal Oxford Cotton Shirt", category: "Shirts", originalPrice: 145.00, discountPrice: 109.00, rating: 4.8, reviewsCount: 86, featured: true, newArrival: false, bestSeller: true, sizes: ["S", "M", "L", "XL"], colors: ["Pearl White", "Sky Blue"], image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80", description: "Egyptian cotton oxford shirt with mother-of-pearl buttons, a reinforced spread collar and a clean tailored fit that moves from boardroom to banquet." },
  { id: 105, name: "Monarch Slim-Fit Wool Trousers", category: "Pants", originalPrice: 165.00, discountPrice: 129.00, rating: 4.7, reviewsCount: 54, featured: false, newArrival: true, bestSeller: false, sizes: ["30", "32", "34", "36"], colors: ["Charcoal Grey", "Midnight Navy"], image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=80", description: "Slim-fit trousers in superfine merino wool with a flat front, tapered leg and hidden stretch waistband for all-day tailored comfort." },
  { id: 106, name: "Heritage Indigo Selvedge Jeans", category: "Jeans", originalPrice: 150.00, discountPrice: 115.00, rating: 4.9, reviewsCount: 103, featured: true, newArrival: false, bestSeller: true, sizes: ["30", "32", "34", "36"], colors: ["Indigo Wash", "Jet Black"], image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80", description: "Japanese selvedge denim with a deep indigo wash, chain-stitched hems and copper rivets. Ages beautifully, fits like it was made for you." },
  { id: 107, name: "Sovereign Leather Oxford Shoes", category: "Shoes", originalPrice: 280.00, discountPrice: 219.00, rating: 4.9, reviewsCount: 77, featured: true, newArrival: true, bestSeller: true, sizes: ["UK 7", "UK 8", "UK 9", "UK 10", "UK 11"], colors: ["Calfskin Black", "Tan Brown"], image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=900&q=80", description: "Hand-burnished full-grain calfskin oxfords on a leather sole with cushioned insoles and gold eyelets. Quiet luxury, built to last decades." },
  { id: 108, name: "Chronos Sovereign Automatic Watch", category: "Watches", originalPrice: 450.00, discountPrice: 349.00, rating: 5.0, reviewsCount: 141, featured: true, newArrival: false, bestSeller: true, sizes: ["One Size"], colors: ["Gold / Black", "Gold / Ivory"], image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80", description: "Swiss automatic movement, sapphire crystal, gold-tone case and a hand-stitched leather strap. A daily centerpiece presented in a lacquered gift box." },
  { id: 109, name: "Monarch Crossbody Leather Bag", category: "Bags", originalPrice: 320.00, discountPrice: 249.00, rating: 4.8, reviewsCount: 68, featured: false, newArrival: true, bestSeller: false, sizes: ["One Size"], colors: ["Obsidian Black", "Cognac Tan"], image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80", description: "Structured crossbody in vegetable-tanned leather with gold hardware, a suede-lined interior and an adjustable strap. Impeccable stitching, inside and out." },
  { id: 110, name: "Imperial Silk Pocket Square Set", category: "Accessories", originalPrice: 85.00, discountPrice: 59.00, rating: 4.7, reviewsCount: 41, featured: false, newArrival: false, bestSeller: false, sizes: ["One Size"], colors: ["Gold Paisley", "Midnight Navy"], image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80", description: "A trio of hand-rolled mulberry silk pocket squares in gold paisley and midnight prints. The finishing touch for any tailored look." },
  { id: 111, name: "Essential Pima Cotton T-Shirt", category: "T-Shirts", originalPrice: 75.00, discountPrice: 49.00, rating: 4.8, reviewsCount: 119, featured: false, newArrival: true, bestSeller: true, sizes: ["S", "M", "L", "XL"], colors: ["Pearl White", "Obsidian Black"], image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80", description: "Heavyweight Peruvian pima cotton tee with a bound collar and a tailored drape. The luxury basic every wardrobe deserves, in two timeless shades." },
  { id: 112, name: "Celeste Cashmere Wrap Coat", category: "Women's Fashion", originalPrice: 380.00, discountPrice: 289.00, rating: 4.9, reviewsCount: 58, featured: true, newArrival: true, bestSeller: false, sizes: ["XS", "S", "M", "L"], colors: ["Camel Gold", "Jet Black"], image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80", description: "Double-faced cashmere wrap coat with a self-tie belt, horn buttons and a floor-grazing silhouette. Warmth and drama in equal measure." }
];

/* ---------- State & helpers ---------- */
function getProducts() {
  try {
    const stored = JSON.parse(localStorage.getItem('alaqsa_products') || 'null');
    if (Array.isArray(stored) && stored.length) return stored;
  } catch (e) {}
  localStorage.setItem('alaqsa_products', JSON.stringify(DEFAULT_PRODUCTS));
  return DEFAULT_PRODUCTS.slice();
}
function saveProducts(products) { localStorage.setItem('alaqsa_products', JSON.stringify(products)); }

function getCart() { try { return JSON.parse(localStorage.getItem('alaqsa_cart') || '[]'); } catch (e) { return []; } }
function saveCart(cart) { localStorage.setItem('alaqsa_cart', JSON.stringify(cart)); }

function getWishlist() { try { return JSON.parse(localStorage.getItem('alaqsa_wishlist') || '[]'); } catch (e) { return []; } }
function saveWishlist(list) { localStorage.setItem('alaqsa_wishlist', JSON.stringify(list)); }

function getDemoUser() { try { return JSON.parse(localStorage.getItem('alaqsa_demo_user') || 'null'); } catch (e) { return null; } }

function getOrders() { try { return JSON.parse(localStorage.getItem('alaqsa_orders') || '[]'); } catch (e) { return []; } }
function saveOrders(orders) { localStorage.setItem('alaqsa_orders', JSON.stringify(orders)); }

function formatPrice(n) { return '$' + Number(n).toFixed(2); }
function calculateDiscount(p) { return Math.round(((p.originalPrice - p.discountPrice) / p.originalPrice) * 100); }

/* ---------- Product card ---------- */
function createProductCardHTML(p) {
  const discountPct = calculateDiscount(p);
  const wished = getWishlist().includes(p.id);
  const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5 - Math.round(p.rating));
  return `
    <article class="product-card">
      <div class="product-img-wrap">
        <a href="product.html?id=${p.id}"><img src="${p.image}" alt="${p.name}" loading="lazy"></a>
        <span class="discount-badge">-${discountPct}%</span>
        <button type="button" class="wishlist-float-btn ${wished ? 'active' : ''}" onclick="toggleWishlist(${p.id})" aria-label="Wishlist">${wished ? '♥' : '♡'}</button>
      </div>
      <div class="product-body">
        <span class="product-cat">${p.category}</span>
        <h3 class="product-title"><a href="product.html?id=${p.id}">${p.name}</a></h3>
        <div class="product-rating"><span class="stars">${stars}</span><span>${p.rating} (${p.reviewsCount})</span></div>
        <div class="product-price-row">
          <span class="price-current">${formatPrice(p.discountPrice)}</span>
          <span class="price-original">${formatPrice(p.originalPrice)}</span>
        </div>
        <div class="product-actions">
          <button type="button" class="btn btn-gold" onclick="addToCart(${p.id})">Add to Cart</button>
          <a href="product.html?id=${p.id}" class="btn btn-outline-dark">Details</a>
        </div>
      </div>
    </article>`;
}

/* ---------- Cart & wishlist actions ---------- */
function addToCart(id, qty, size, color) {
  const p = getProducts().find(item => item.id === Number(id));
  if (!p) return;
  const cart = getCart();
  const q = qty ? Number(qty) : 1;
  const s = size || (p.sizes && p.sizes[0]) || '';
  const c = color || (p.colors && p.colors[0]) || '';
  const existing = cart.find(item => item.id === p.id && item.size === s && item.color === c);
  if (existing) { existing.qty += q; }
  else { cart.push({ id: p.id, name: p.name, price: p.discountPrice, image: p.image, size: s, color: c, qty: q }); }
  saveCart(cart);
  updateHeaderBadges();
  showToast(p.name + ' added to your shopping bag.');
}

function toggleWishlist(id) {
  const list = getWishlist();
  const idx = list.indexOf(Number(id));
  if (idx > -1) { list.splice(idx, 1); showToast('Removed from wishlist.'); }
  else { list.push(Number(id)); showToast('Saved to your wishlist.'); }
  saveWishlist(list);
  updateHeaderBadges();
  document.querySelectorAll('.wishlist-float-btn').forEach(btn => {
    const m = btn.getAttribute('onclick') || '';
    if (m.indexOf('toggleWishlist(' + id + ')') > -1) {
      btn.classList.toggle('active', list.includes(Number(id)));
      btn.textContent = list.includes(Number(id)) ? '♥' : '♡';
    }
  });
  if (typeof renderWishlistSection === 'function' && document.getElementById('wishlistGrid')) renderWishlistSection();
}

function updateCartQty(index, delta) {
  const cart = getCart();
  if (!cart[index]) return;
  cart[index].qty = Math.max(1, cart[index].qty + delta);
  saveCart(cart);
  updateHeaderBadges();
  if (typeof renderCartPage === 'function') renderCartPage();
}

function removeFromCart(index) {
  const cart = getCart();
  if (!cart[index]) return;
  const name = cart[index].name;
  cart.splice(index, 1);
  saveCart(cart);
  updateHeaderBadges();
  showToast(name + ' removed from your bag.');
  if (typeof renderCartPage === 'function') renderCartPage();
}

function updateHeaderBadges() {
  const cartCount = getCart().reduce((sum, item) => sum + (item.qty || 0), 0);
  const wishCount = getWishlist().length;
  document.querySelectorAll('[data-cart-count]').forEach(el => { el.textContent = cartCount; el.style.display = cartCount ? 'flex' : 'none'; });
  document.querySelectorAll('[data-wishlist-count]').forEach(el => { el.textContent = wishCount; el.style.display = wishCount ? 'flex' : 'none'; });
}

/* ---------- Shared header & footer ---------- */
function logoHTML() {
  return '<span class="logo-white">AL</span><span class="logo-space"></span><span class="logo-white">A</span><span class="logo-q">Q</span><span class="logo-white">SA</span><span class="logo-space"></span><span class="logo-white">FASHION</span>';
}

function renderSharedShell() {
  const headerEl = document.getElementById('site-header');
  if (headerEl) {
    headerEl.innerHTML = `
    <header class="header">
      <div class="nav-container">
        <a href="index.html" class="brand-logo">${logoHTML()}</a>
        <nav class="nav-links">
          <a href="index.html">Home</a>
          <a href="shop.html">Shop</a>
          <div class="dropdown">
            <a href="shop.html">Categories ▾</a>
            <div class="dropdown-menu">
              ${CATEGORIES.map(c => `<a href="shop.html?category=${encodeURIComponent(c)}">${c}</a>`).join('')}
            </div>
          </div>
          <a href="admin.html">Admin</a>
        </nav>
        <div class="header-right">
          <div class="search-box">
            <input type="text" id="headerSearchInput" placeholder="Search luxury pieces..." autocomplete="off">
            <div class="search-results-dropdown" id="searchResultsDropdown"></div>
          </div>
          <a href="cart.html#wishlist" class="icon-btn" title="Wishlist">♡<span class="badge-count" data-wishlist-count style="display:none;">0</span></a>
          <a href="cart.html" class="icon-btn" title="Shopping Bag">🛍<span class="badge-count" data-cart-count style="display:none;">0</span></a>
          <a href="login.html" class="icon-btn" title="My Account">👤</a>
          <button type="button" class="icon-btn mobile-menu-toggle" id="mobileMenuBtn" aria-label="Menu">☰</button>
        </div>
      </div>
    </header>
    <div class="mobile-drawer" id="mobileDrawer">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
        <span class="brand-logo" style="font-size:1.1rem;">${logoHTML()}</span>
        <button type="button" class="icon-btn" id="drawerCloseBtn" aria-label="Close">✕</button>
      </div>
      <a href="index.html">Home</a>
      <a href="shop.html">Shop</a>
      ${CATEGORIES.map(c => `<a href="shop.html?category=${encodeURIComponent(c)}">${c}</a>`).join('')}
      <a href="cart.html">Shopping Bag</a>
      <a href="login.html">My Account</a>
      <a href="admin.html">Admin</a>
    </div>
    <div class="drawer-overlay" id="drawerOverlay"></div>`;
  }

  const footerEl = document.getElementById('site-footer');
  if (footerEl) {
    footerEl.innerHTML = `
    <footer class="footer">
      <div class="footer-grid">
        <div>
          <div class="brand-logo" style="margin-bottom:16px;">${logoHTML()}</div>
          <p>International luxury fashion &amp; accessories — obsidian black, pure ivory and 24k gold. Curated for discerning wardrobes worldwide.</p>
        </div>
        <div>
          <h4>Shop</h4>
          <ul>
            <li><a href="shop.html">All Collections</a></li>
            <li><a href="shop.html?filter=new">New Arrivals</a></li>
            <li><a href="shop.html?filter=best">Best Sellers</a></li>
            <li><a href="cart.html">Shopping Bag</a></li>
          </ul>
        </div>
        <div>
          <h4>Categories</h4>
          <ul>
            ${CATEGORIES.slice(0, 5).map(c => `<li><a href="shop.html?category=${encodeURIComponent(c)}">${c}</a></li>`).join('')}
          </ul>
        </div>
        <div>
          <h4>Client Care</h4>
          <ul>
            <li><a href="login.html">My Account</a></li>
            <li><a href="checkout.html">Checkout</a></li>
            <li><a href="admin.html">Admin Dashboard</a></li>
            <li><a href="register.html">Create Account</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">© 2026 AL AQSA FASHION — Redefining Modern Luxury &amp; Timeless Elegance. Demo storefront: cart &amp; orders are saved in your browser only.</div>
    </footer>`;
  }

  if (!document.getElementById('toast-container')) {
    const t = document.createElement('div');
    t.id = 'toast-container';
    document.body.appendChild(t);
  }
  if (!document.getElementById('backToTop')) {
    const b = document.createElement('button');
    b.id = 'backToTop';
    b.type = 'button';
    b.textContent = '↑';
    b.setAttribute('aria-label', 'Back to top');
    b.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(b);
  }
}

/* ---------- Live search ---------- */
function initLiveSearch() {
  const input = document.getElementById('headerSearchInput');
  const dropdown = document.getElementById('searchResultsDropdown');
  if (!input || !dropdown) return;
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { dropdown.classList.remove('show'); dropdown.innerHTML = ''; return; }
    const matches = getProducts().filter(p =>
      p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    ).slice(0, 6);
    if (!matches.length) {
      dropdown.innerHTML = '<div style="padding:14px;font-size:0.88rem;color:#666;">No matching pieces found.</div>';
    } else {
      dropdown.innerHTML = matches.map(p => `
        <a href="product.html?id=${p.id}">
          <img src="${p.image}" alt="">
          <span><strong>${p.name}</strong><br><span style="color:#888;font-size:0.8rem;">${p.category} · ${formatPrice(p.discountPrice)}</span></span>
        </a>`).join('');
    }
    dropdown.classList.add('show');
  });
  input.addEventListener('blur', () => setTimeout(() => dropdown.classList.remove('show'), 200));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && input.value.trim()) window.location.href = 'shop.html?q=' + encodeURIComponent(input.value.trim());
    if (e.key === 'Escape') dropdown.classList.remove('show');
  });
}

/* ---------- Toast ---------- */
function showToast(message) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity 0.4s'; }, 2600);
  setTimeout(() => toast.remove(), 3100);
}

/* ---------- Initialiser ---------- */
window.addEventListener('DOMContentLoaded', () => {
  renderSharedShell();
  setTimeout(() => {
    const pre = document.getElementById('preloader');
    if (pre) pre.classList.add('hidden');
  }, 300);
  updateHeaderBadges();
  initLiveSearch();
  window.addEventListener('scroll', () => {
    const btn = document.getElementById('backToTop');
    if (btn) btn.classList.toggle('show', window.scrollY > 400);
  });
  const openBtn = document.getElementById('mobileMenuBtn');
  const closeBtn = document.getElementById('drawerCloseBtn');
  const drawer = document.getElementById('mobileDrawer');
  const overlay = document.getElementById('drawerOverlay');
  const setDrawer = (open) => {
    if (drawer) drawer.classList.toggle('open', open);
    if (overlay) overlay.classList.toggle('open', open);
  };
  if (openBtn) openBtn.addEventListener('click', () => setDrawer(true));
  if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
  if (overlay) overlay.addEventListener('click', () => setDrawer(false));
});
