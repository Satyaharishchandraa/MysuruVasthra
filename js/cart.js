/* =========================================================
   CART — localStorage-backed, frontend-only shopping cart.
   Cart shape: [{ id, name, price, image_tone, icon, size, qty }]
   ========================================================= */

const CART_KEY = "mv_cart_v1";
const WISHLIST_KEY = "mv_wishlist_v1";

function getCart(){
  try{
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  }catch(e){ return []; }
}

function saveCart(cart){
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function cartLineKey(id, size){ return id + "::" + (size || ""); }

function addToCart(product, qty, size){
  qty = qty || 1;
  const cart = getCart();
  const key = cartLineKey(product.id, size);
  const existing = cart.find(i => cartLineKey(i.id, i.size) === key);
  const unitPrice = product.salePrice || product.price;
  if(existing){
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: unitPrice,
      tone: product.tone,
      icon: product.icon,
      size: size || null,
      qty: qty
    });
  }
  saveCart(cart);
  showToast(product.name + " added to your bag");
  renderCartDrawer();
}

function removeFromCart(id, size){
  let cart = getCart();
  cart = cart.filter(i => cartLineKey(i.id, i.size) !== cartLineKey(id, size));
  saveCart(cart);
  renderCartDrawer();
}

function updateQty(id, size, delta){
  const cart = getCart();
  const item = cart.find(i => cartLineKey(i.id, i.size) === cartLineKey(id, size));
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0){
    removeFromCart(id, size);
    return;
  }
  saveCart(cart);
  renderCartDrawer();
}

function cartSubtotal(){
  return getCart().reduce((sum, i) => sum + i.price * i.qty, 0);
}
function cartCount(){
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}

function updateCartCount(){
  document.querySelectorAll(".cart-count").forEach(el => {
    const n = cartCount();
    el.textContent = n;
    el.style.display = n > 0 ? "flex" : "none";
  });
}

function fmtPrice(n){
  return SITE_CONFIG.currency + Math.round(n).toLocaleString("en-IN");
}

/* ---------- Cart drawer rendering (used on every page) ---------- */
function productMediaSVG(icon, size){
  size = size || 48;
  const icons = {
    saree: `<svg viewBox="0 0 64 64" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M22 6c4 6 4 12 0 18-6 8-8 18-4 34h28c4-16 2-26-4-34-4-6-4-12 0-18"/><path d="M18 58h28M24 12h16" stroke-dasharray="2 3"/></svg>`,
    kurti: `<svg viewBox="0 0 64 64" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M24 8l-6 6-6 10 6 4v28h28V28l6-4-6-10-6-6"/><path d="M24 8c2 4 4 6 8 6s6-2 8-6" /></svg>`,
    lehenga: `<svg viewBox="0 0 64 64" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M26 6h12l4 16-24 6-4-14z"/><path d="M14 28l6 30h24l6-30" /><path d="M14 28c8 4 28 4 36 0" /></svg>`,
    dress: `<svg viewBox="0 0 64 64" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M24 8l-4 8 4 4-6 34h28l-6-34 4-4-4-8" /><path d="M24 8c2 4 4 6 8 6s6-2 8-6" /></svg>`,
    dupatta: `<svg viewBox="0 0 64 64" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M8 16c10 8 10 24 0 32M56 16c-10 8-10 24 0 32M8 16c16-6 32-6 48 0M8 48c16 6 32 6 48 0" /></svg>`,
  };
  return icons[icon] || icons.saree;
}

function renderCartDrawer(){
  const wrap = document.getElementById("cartItems");
  const foot = document.getElementById("cartFoot");
  if(!wrap) return;
  const cart = getCart();
  if(cart.length === 0){
    wrap.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
        <h3>Your bag is empty</h3>
        <p>Explore the collection and add something beautiful.</p>
        <a href="shop.html" class="btn btn-primary">Shop Now</a>
      </div>`;
    if(foot) foot.style.display = "none";
    return;
  }
  if(foot) foot.style.display = "block";
  wrap.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="thumb tone-${item.tone}" style="display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.85)">${productMediaSVG(item.icon, 30)}</div>
      <div>
        <h4>${item.name}</h4>
        <div class="meta">${item.size ? "Size: " + item.size : ""}</div>
        <div class="qty-stepper">
          <button aria-label="Decrease quantity" onclick="updateQty('${item.id}', ${item.size ? "'"+item.size+"'" : "null"}, -1)">−</button>
          <span>${item.qty}</span>
          <button aria-label="Increase quantity" onclick="updateQty('${item.id}', ${item.size ? "'"+item.size+"'" : "null"}, 1)">+</button>
        </div>
        <button class="remove-item" onclick="removeFromCart('${item.id}', ${item.size ? "'"+item.size+"'" : "null"})">Remove</button>
      </div>
      <div class="item-price">${fmtPrice(item.price * item.qty)}</div>
    </div>
  `).join("");

  if(foot){
    foot.innerHTML = `
      <div class="cart-subtotal"><span>Subtotal</span><span>${fmtPrice(cartSubtotal())}</span></div>
      <a href="checkout.html" class="btn btn-primary btn-block">Proceed to Checkout</a>
      <button class="btn btn-outline btn-block" onclick="closeCart()">Continue Shopping</button>
      <p class="cart-note">Delivery calculated at checkout · No online payment required</p>
    `;
  }
}

function openCart(){
  document.getElementById("cartDrawer")?.classList.add("open");
  document.getElementById("cartScrim")?.classList.add("show");
  document.body.style.overflow = "hidden";
  renderCartDrawer();
}
function closeCart(){
  document.getElementById("cartDrawer")?.classList.remove("open");
  document.getElementById("cartScrim")?.classList.remove("show");
  document.body.style.overflow = "";
}

/* ---------- Toast ---------- */
let toastTimer;
function showToast(msg){
  const t = document.getElementById("toast");
  if(!t) return;
  t.querySelector("span").textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
}

/* ---------- WhatsApp order message ---------- */
function buildOrderMessage(customer){
  const cart = getCart();
  const subtotal = cartSubtotal();
  const delivery = (SITE_CONFIG.freeDeliveryThreshold && subtotal >= SITE_CONFIG.freeDeliveryThreshold) ? 0 : SITE_CONFIG.deliveryCharge;
  const total = subtotal + delivery;

  let lines = [];
  lines.push(`Hello ${SITE_CONFIG.businessName}, I would like to place an order.`);
  lines.push("");
  lines.push("Order Details");
  lines.push("");
  cart.forEach(item => {
    lines.push(item.name + (item.size ? " (Size: " + item.size + ")" : ""));
    lines.push(`Quantity: ${item.qty}`);
    lines.push(`Price: ${fmtPrice(item.price * item.qty)}`);
    lines.push("");
  });
  lines.push(`Subtotal: ${fmtPrice(subtotal)}`);
  lines.push(`Delivery: ${delivery === 0 ? "Free" : fmtPrice(delivery)}`);
  lines.push(`Order Total: ${fmtPrice(total)}`);
  lines.push("");
  lines.push("Customer Details");
  lines.push("");
  lines.push(`Name: ${customer.name}`);
  lines.push(`Phone: ${customer.phone}`);
  lines.push(`Address: ${customer.address}`);
  lines.push(`City: ${customer.city}`);
  lines.push(`Pincode: ${customer.pincode}`);
  lines.push("");
  lines.push(`Additional Notes: ${customer.notes || "-"}`);
  lines.push("");
  lines.push("Please confirm availability and order details.");
  return lines.join("\n");
}

function sendOrderToWhatsApp(customer){
  const message = buildOrderMessage(customer);
  const url = `https://wa.me/${SITE_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

function buildSingleProductMessage(product, qty, size){
  let lines = [];
  lines.push(`Hello ${SITE_CONFIG.businessName}, I'm interested in ${product.name}.`);
  lines.push(`Price: ${fmtPrice(product.salePrice || product.price)}`);
  lines.push(`Quantity: ${qty || 1}`);
  if(size) lines.push(`Size: ${size}`);
  lines.push("Please confirm availability.");
  return lines.join("\n");
}

function orderSingleProductOnWhatsApp(product, qty, size){
  const message = buildSingleProductMessage(product, qty, size);
  const url = `https://wa.me/${SITE_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

document.addEventListener("DOMContentLoaded", updateCartCount);
