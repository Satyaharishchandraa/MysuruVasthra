/* =========================================================
   SHARED SITE BEHAVIOUR
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  // Header scroll shadow
  const header = document.querySelector(".site-header");
  if(header){
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 8);
    }, { passive: true });
  }

  // Mobile menu
  const burger = document.getElementById("navBurger");
  const mobileMenu = document.getElementById("mobileMenu");
  const menuScrim = document.getElementById("menuScrim");
  const closeMenu = document.getElementById("closeMenu");
  function openMobileMenu(){ mobileMenu?.classList.add("open"); menuScrim?.classList.add("show"); document.body.style.overflow="hidden"; }
  function hideMobileMenu(){ mobileMenu?.classList.remove("open"); menuScrim?.classList.remove("show"); document.body.style.overflow=""; }
  burger?.addEventListener("click", openMobileMenu);
  closeMenu?.addEventListener("click", hideMobileMenu);
  menuScrim?.addEventListener("click", () => { hideMobileMenu(); closeCart(); closeSearch(); });

  // Cart drawer open/close
  document.querySelectorAll("[data-open-cart]").forEach(btn => btn.addEventListener("click", (e) => { e.preventDefault(); openCart(); }));
  document.getElementById("cartScrim")?.addEventListener("click", closeCart);
  document.getElementById("closeCart")?.addEventListener("click", closeCart);
  renderCartDrawer();

  // Search overlay
  document.querySelectorAll("[data-open-search]").forEach(btn => btn.addEventListener("click", (e) => { e.preventDefault(); openSearch(); }));
  document.getElementById("closeSearch")?.addEventListener("click", closeSearch);
  document.getElementById("searchInput")?.addEventListener("input", handleSearchInput);

  // Wishlist toggles (delegated)
  document.body.addEventListener("click", (e) => {
    const btn = e.target.closest(".wishlist");
    if(btn){
      e.preventDefault();
      toggleWishlist(btn.dataset.id, btn);
    }
    const qv = e.target.closest(".quick-view-btn");
    if(qv){
      e.preventDefault();
      openQuickView(qv.dataset.id);
    }
    const addMini = e.target.closest(".add-cart-mini");
    if(addMini){
      e.preventDefault();
      const product = getProductById(addMini.dataset.id);
      if(product) addToCart(product, 1, (product.sizes && product.sizes.length) ? product.sizes[0] : null);
    }
  });

  applyWishlistState();
  initRevealOnScroll();
  markActiveNav();

  // Quick view modal close handlers
  document.getElementById("qvScrim")?.addEventListener("click", closeQuickView);
  document.getElementById("qvClose")?.addEventListener("click", closeQuickView);
});

/* ---------- Active nav highlighting ---------- */
function markActiveNav(){
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-main a, .mobile-tabbar a").forEach(a => {
    const href = a.getAttribute("href");
    if(href === path) a.classList.add("active");
  });
}

/* ---------- Scroll reveal ---------- */
function initRevealOnScroll(){
  const items = document.querySelectorAll(".reveal");
  if(!items.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){ entry.target.classList.add("in"); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  items.forEach(i => obs.observe(i));
}

/* ---------- Wishlist ---------- */
function getWishlist(){
  try{ return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || []; }catch(e){ return []; }
}
function toggleWishlist(id, btnEl){
  let list = getWishlist();
  if(list.includes(id)){ list = list.filter(x => x !== id); }
  else { list.push(id); showToast("Added to wishlist"); }
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
  applyWishlistState();
}
function applyWishlistState(){
  const list = getWishlist();
  document.querySelectorAll(".wishlist").forEach(btn => {
    btn.classList.toggle("active", list.includes(btn.dataset.id));
  });
}

/* ---------- Search overlay ---------- */
function openSearch(){
  document.getElementById("searchOverlay")?.classList.add("open");
  document.getElementById("searchInput")?.focus();
  document.body.style.overflow = "hidden";
}
function closeSearch(){
  document.getElementById("searchOverlay")?.classList.remove("open");
  document.body.style.overflow = "";
}
function handleSearchInput(e){
  const q = e.target.value.trim().toLowerCase();
  const results = document.getElementById("searchResults");
  if(!results) return;
  if(q.length < 2){ results.innerHTML = ""; return; }
  const matches = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)).slice(0, 8);
  if(matches.length === 0){
    results.innerHTML = `<p style="padding:16px 0;color:var(--ink-soft)">No products found for "${q}"</p>`;
    return;
  }
  results.innerHTML = matches.map(p => `
    <a class="search-result-item" href="product.html?id=${p.id}">
      <div class="thumb tone-${p.tone}" style="display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.85)">${productMediaSVG(p.icon, 24)}</div>
      <div>
        <div style="font-family:var(--font-display);font-size:.95rem">${p.name}</div>
        <div style="font-size:.78rem;color:var(--ink-soft)">${fmtPrice(p.salePrice || p.price)}</div>
      </div>
    </a>
  `).join("");
}

/* ---------- Quick View Modal ---------- */
function openQuickView(id){
  const p = getProductById(id);
  if(!p) return;
  const modal = document.getElementById("quickViewModal");
  const body = document.getElementById("qvBody");
  if(!modal || !body) return;
  const sizesHTML = p.sizes && p.sizes.length ? `
    <div class="option-row">
      <label class="opt-label">Size</label>
      <div class="size-row" id="qvSizes">
        ${p.sizes.map((s,i) => `<div class="size-chip ${i===0?'selected':''}" data-size="${s}">${s}</div>`).join("")}
      </div>
    </div>` : "";
  body.innerHTML = `
    <div class="pdp-gallery-main tone-${p.tone}" style="display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.9);aspect-ratio:4/5">${productMediaSVG(p.icon, 120)}</div>
    <div class="pdp-info" style="padding-top:20px">
      <div class="product-cat">${getCategoryById(p.category)?.name || p.category}</div>
      <h3>${p.name}</h3>
      <div class="pdp-price"><span class="price ${p.salePrice?'sale':''}">${fmtPrice(p.salePrice||p.price)}</span>${p.salePrice?`<span class="price-strike">${fmtPrice(p.price)}</span>`:""}</div>
      <p>${p.description}</p>
      ${sizesHTML}
      <div class="pdp-actions">
        <button class="btn btn-primary" id="qvAddCart">Add to Cart</button>
        <a class="btn btn-outline" href="product.html?id=${p.id}">View Full Details</a>
      </div>
    </div>
  `;
  let selectedSize = p.sizes && p.sizes.length ? p.sizes[0] : null;
  body.querySelectorAll(".size-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      body.querySelectorAll(".size-chip").forEach(c => c.classList.remove("selected"));
      chip.classList.add("selected");
      selectedSize = chip.dataset.size;
    });
  });
  document.getElementById("qvAddCart")?.addEventListener("click", () => {
    addToCart(p, 1, selectedSize);
  });
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeQuickView(){
  document.getElementById("quickViewModal")?.classList.remove("open");
  document.body.style.overflow = "";
}
