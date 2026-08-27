# Mysuru Vasthra — Website

A premium, frontend-only e-commerce website with WhatsApp-based ordering.
No database, login, or payment gateway — orders are placed by generating a
pre-filled WhatsApp message.

## How to view it

Just open `index.html` in a browser, or serve the folder with any static
file server (e.g. `npx serve .` or drag the folder into Netlify/Vercel/
GitHub Pages). No build step is required — it's plain HTML/CSS/JS.

## What's real vs. placeholder

**Real, verified information already in the site:**
- Business name: Mysuru Vasthra
- Address: 499, 30th Cross, 1st Stage, D Block, JP Nagar, Mysuru, Karnataka 570031
- Phone / WhatsApp: +91 83109 59724
- Hours: 10:30 AM – 9:00 PM, all days
- Google rating: 5.0 ⭐ (35 reviews) — linked to Google Search results rather than
  fabricated review text, since individual review text wasn't available.

**Placeholder — replace before launch:**
- `js/products.js` — the entire product catalogue (16 items) is SAMPLE DATA used
  to demonstrate browsing, filtering, cart and checkout. Replace with your real
  products, prices and descriptions. Each field is documented in the file.
- Product photography — there are no real product/store photos available yet, so
  each product/category shows an elegant tonal placeholder with a line-art icon
  instead of a photo. To add real photos:
  1. Put images in `images/products/` (e.g. `images/products/saree-01.jpg`).
  2. In `js/products.js`, add an `images: ["images/products/saree-01.jpg"]` field
     to a product.
  3. Update the `<img>` rendering in `product.html`, `shop.html` and `index.html`
     to use `product.images[0]` when present, falling back to the current
     placeholder otherwise. (Left as a straightforward next step so you can pick
     your own real photos first.)
- Instagram / social section — hidden because no official, verified Instagram
  account could be confirmed. Add it back once you share the handle.
- Policies (Shipping & Returns, Privacy, Terms) — currently just labels in the
  footer. Add real policy pages once you've decided on your policies.

## Key configuration (js/config.js)

```js
WHATSAPP_NUMBER: "918310959724",   // international format, no + or spaces
deliveryCharge: 0,                  // ₹ amount, or 0 for free delivery
freeDeliveryThreshold: 0,           // 0 = always free
```

Change `WHATSAPP_NUMBER` here if the ordering number ever changes — every
"Order on WhatsApp" button and the checkout flow read from this one place.

## How WhatsApp ordering works

- **Checkout page**: customer fills in name, phone, address, city, pincode
  and optional notes → clicking "Place Order on WhatsApp" opens WhatsApp
  with a formatted message containing the full order, subtotal, delivery
  and total.
- **Single product**: the "Order on WhatsApp" button on any product page
  sends a short message about just that product, quantity and size.
- Both use `https://wa.me/<number>?text=<encoded message>`.

## Architecture notes (for future backend work)

- All product data lives in one file (`js/products.js`) — swapping this for
  an API/database call later means changing one data source, not every page.
- The cart is stored in `localStorage` under the key `mv_cart_v1` — see
  `js/cart.js`. This can be swapped for a server-side cart/session later
  without changing the UI code that calls `addToCart`, `updateQty`, etc.
- No authentication, payment, or backend calls exist yet — everything is
  designed so those can be layered in later (see the "Future-Proof
  Architecture" notes in the original brief) without rebuilding the frontend.

## Pages

- `index.html` — Home
- `shop.html` — Full catalogue with search, filters, and sorting
- `product.html?id=p1` — Product detail (id comes from `js/products.js`)
- `checkout.html` — Checkout form + WhatsApp order generation
- `about.html` — Brand story
- `contact.html` — Store info, map, contact
