/* =========================================================
   PRODUCT DATA
   -----------------------------------------------------------
   ⚠️ SAMPLE / PLACEHOLDER CATALOG
   Mysuru Vasthra's real product list, prices and photography
   were not available at build time, so this file contains a
   representative sample catalog ONLY — used to demonstrate the
   full shopping experience (browse, filter, cart, checkout).

   TO GO LIVE: replace the objects below with the real products.
   Every field is documented. Each product's "images" array can
   hold real photo paths (e.g. "images/products/saree-01.jpg").
   Until real photos are added, the site renders elegant tonal
   placeholders instead of photography — never fake product shots.
   ========================================================= */

const CATEGORIES = [
  { id: "sarees",   name: "Sarees",        desc: "Silk, cotton & festive weaves" },
  { id: "kurtis",   name: "Kurtis & Sets", desc: "Everyday & occasion wear" },
  { id: "ethnic",   name: "Ethnic Wear",   desc: "Suits, lehengas & anarkalis" },
  { id: "dresses",  name: "Dresses",       desc: "Contemporary fusion styles" },
  { id: "dupattas", name: "Dupattas & Stoles", desc: "The finishing drape" },
];

// icon key controls which line-art glyph appears on the placeholder media
const PRODUCTS = [
  { id: "p1", name: "Mysore Silk Saree — Wine & Gold", category: "sarees", price: 4200, salePrice: 3580, sizes: [], colors: ["#7A1F3D","#B8862E"], description: "A classic Mysore silk saree with a woven gold zari border, finished with a rich pallu. A timeless choice for weddings and festive occasions.", care: "Dry clean only. Store folded in a muslin cloth away from direct light.", availability: "in-stock", featured: true, bestseller: true, newArrival: false, tone: 1, icon: "saree" },
  { id: "p2", name: "Handloom Cotton Saree — Teal", category: "sarees", price: 2100, salePrice: null, sizes: [], colors: ["#1F4A44"], description: "Lightweight handloom cotton saree, ideal for daily wear and office occasions. Breathable weave with a simple contrast border.", care: "Hand wash separately in cold water.", availability: "in-stock", featured: true, bestseller: false, newArrival: true, tone: 3, icon: "saree" },
  { id: "p3", name: "Banarasi-Style Silk Saree", category: "sarees", price: 5800, salePrice: 4990, sizes: [], colors: ["#4A3B54"], description: "Rich Banarasi-style silk weave with intricate motifs, well suited for weddings and receptions.", care: "Dry clean only.", availability: "in-stock", featured: false, bestseller: true, newArrival: false, tone: 4, icon: "saree" },
  { id: "p4", name: "Embroidered Anarkali Kurti Set", category: "kurtis", price: 2650, salePrice: 2250, sizes: ["S","M","L","XL"], colors: ["#9C6B3E"], description: "A flowing anarkali-style kurti set with delicate embroidery on the yoke, paired with matching bottoms and dupatta.", care: "Gentle machine wash, do not bleach.", availability: "in-stock", featured: true, bestseller: true, newArrival: false, tone: 5, icon: "kurti" },
  { id: "p5", name: "Straight-Cut Cotton Kurti", category: "kurtis", price: 1150, salePrice: null, sizes: ["S","M","L","XL","XXL"], colors: ["#B8862E","#2B2420"], description: "A versatile everyday cotton kurti with a straight silhouette, easy to dress up or down.", care: "Machine washable.", availability: "in-stock", featured: false, bestseller: false, newArrival: true, tone: 2, icon: "kurti" },
  { id: "p6", name: "Printed Rayon Kurti Set", category: "kurtis", price: 1580, salePrice: 1340, sizes: ["S","M","L"], colors: ["#6E1F3A"], description: "Soft rayon kurti with an all-over print, paired with palazzo bottoms for comfortable all-day wear.", care: "Hand wash recommended.", availability: "low-stock", featured: false, bestseller: false, newArrival: false, tone: 6, icon: "kurti" },
  { id: "p7", name: "Bridal Lehenga — Maroon & Gold", category: "ethnic", price: 12500, salePrice: null, sizes: ["S","M","L"], colors: ["#7A1F3D"], description: "An heirloom-style bridal lehenga with hand-finished embellishment, layered skirt and matching dupatta.", care: "Dry clean only. Professional storage recommended.", availability: "in-stock", featured: true, bestseller: false, newArrival: false, tone: 1, icon: "lehenga" },
  { id: "p8", name: "Chanderi Anarkali Suit", category: "ethnic", price: 3450, salePrice: 2990, sizes: ["S","M","L","XL"], colors: ["#1F4A44"], description: "Chanderi fabric anarkali suit with a fitted bodice and flared silhouette, ideal for festive gatherings.", care: "Dry clean recommended.", availability: "in-stock", featured: true, bestseller: true, newArrival: false, tone: 3, icon: "lehenga" },
  { id: "p9", name: "Party-Wear Sharara Set", category: "ethnic", price: 4100, salePrice: null, sizes: ["S","M","L"], colors: ["#4A3B54"], description: "A statement sharara set with a fitted kurti, flared pants and dupatta, made for evening celebrations.", care: "Dry clean only.", availability: "in-stock", featured: false, bestseller: false, newArrival: true, tone: 4, icon: "lehenga" },
  { id: "p10", name: "Fit & Flare Fusion Dress", category: "dresses", price: 1890, salePrice: 1590, sizes: ["S","M","L"], colors: ["#9C6B3E"], description: "A contemporary fusion dress blending Indian print with a modern silhouette — perfect for brunch or festive-casual days.", care: "Machine wash cold.", availability: "in-stock", featured: false, bestseller: false, newArrival: true, tone: 5, icon: "dress" },
  { id: "p11", name: "A-Line Ikat Print Dress", category: "dresses", price: 1650, salePrice: null, sizes: ["S","M","L","XL"], colors: ["#B8862E"], description: "An A-line dress in a handwoven-style ikat print, tailored for easy everyday elegance.", care: "Hand wash separately.", availability: "in-stock", featured: false, bestseller: false, newArrival: false, tone: 2, icon: "dress" },
  { id: "p12", name: "Zari-Border Silk Dupatta", category: "dupattas", price: 950, salePrice: 790, sizes: [], colors: ["#B8862E","#7A1F3D"], description: "A pure silk dupatta finished with a woven zari border — the perfect layering piece for any kurti or suit.", care: "Dry clean only.", availability: "in-stock", featured: false, bestseller: true, newArrival: false, tone: 1, icon: "dupatta" },
  { id: "p13", name: "Organza Printed Stole", category: "dupattas", price: 690, salePrice: null, sizes: [], colors: ["#1F4A44"], description: "A lightweight organza stole with a delicate print, ideal for adding a finishing touch to festive outfits.", care: "Hand wash gently.", availability: "in-stock", featured: false, bestseller: false, newArrival: true, tone: 3, icon: "dupatta" },
  { id: "p14", name: "Kanjivaram-Style Silk Saree", category: "sarees", price: 6800, salePrice: 5990, sizes: [], colors: ["#6E1F3A","#B8862E"], description: "A Kanjivaram-style silk saree with a temple border motif, woven for grandeur and longevity.", care: "Dry clean only.", availability: "in-stock", featured: true, bestseller: false, newArrival: false, tone: 6, icon: "saree" },
  { id: "p15", name: "Ethnic Jacket Kurti Set", category: "kurtis", price: 2350, salePrice: null, sizes: ["S","M","L","XL"], colors: ["#4A3B54"], description: "A kurti set layered with an embroidered jacket for an occasion-ready ensemble.", care: "Dry clean recommended.", availability: "out-of-stock", featured: false, bestseller: false, newArrival: false, tone: 4, icon: "kurti" },
  { id: "p16", name: "Georgette Floral Saree", category: "sarees", price: 2450, salePrice: 1990, sizes: [], colors: ["#9C6B3E"], description: "A flowing georgette saree with a floral print, lightweight enough for day-long festivities.", care: "Hand wash cold, dry in shade.", availability: "in-stock", featured: false, bestseller: false, newArrival: true, tone: 5, icon: "saree" },
];

// Convenience lookups
function getProductById(id){ return PRODUCTS.find(p => p.id === id); }
function getCategoryById(id){ return CATEGORIES.find(c => c.id === id); }
