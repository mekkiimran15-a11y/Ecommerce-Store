/* ============================================================
   RESHAM — Pakistani Ethnic Wear E-commerce
   All product data + interactivity lives here.
   ============================================================ */

const PRODUCTS = [
  { id:1, name:"Zeeshan Lawn Print Suit", category:"lawn", fabric:"Pure Lawn Cotton", price:4590, oldPrice:5990, tag:"New", seed:"lawn1",
    desc:"A 3-piece unstitched lawn suit with digital floral print. Shirt, dupatta and trouser included — breathable and perfect for daily summer wear.",
    sizes:["Unstitched","S","M","L","XL"] },
  { id:2, name:"Nayab Embroidered Lawn", category:"lawn", fabric:"Lawn with Thread Embroidery", price:6290, oldPrice:null, tag:"Bestseller", seed:"lawn2",
    desc:"Hand-finished thread embroidery on the neckline and sleeves, paired with a chiffon dupatta and dyed cotton trouser.",
    sizes:["Unstitched","S","M","L","XL"] },
  { id:3, name:"Aroosa Chiffon Formal", category:"chiffon", fabric:"Pure Chiffon", price:12900, oldPrice:15900, tag:"Sale", seed:"chiffon1",
    desc:"Flowy pure chiffon shirt with sequinned embroidery, raw silk inner and organza dupatta — built for evening formals.",
    sizes:["S","M","L","XL"] },
  { id:4, name:"Mahira Silk Party Wear", category:"silk", fabric:"Katan Silk", price:16500, oldPrice:null, tag:"New", seed:"silk1",
    desc:"Rich katan silk with a heavier drape and gota lace border, tailored for weddings and festive gatherings.",
    sizes:["S","M","L","XL"] },
  { id:5, name:"Farah Organza Duppata Suit", category:"organza", fabric:"Organza + Silk", price:14200, oldPrice:17200, tag:"Sale", seed:"organza1",
    desc:"Structured organza dupatta paired with a silk shirt and trouser — crisp silhouette with a soft, layered hem.",
    sizes:["S","M","L","XL"] },
  { id:6, name:"Zoya Casual Cotton Kurti", category:"casual", fabric:"Soft Cotton", price:2890, oldPrice:null, tag:null, seed:"casual1",
    desc:"A single-piece cotton kurti, breathable and easy to style for everyday errands or casual outings.",
    sizes:["S","M","L","XL","XXL"] },
  { id:7, name:"Rania Bridal Maxi", category:"bridal", fabric:"Silk Velvet with Zardozi", price:48500, oldPrice:59900, tag:"Bridal", seed:"bridal1",
    desc:"Heavy zardozi and dabka embroidery over silk velvet — a statement piece for the walima or reception.",
    sizes:["S","M","L","XL"] },
  { id:8, name:"Iqra Bridal Lehenga", category:"bridal", fabric:"Raw Silk + Net", price:62000, oldPrice:null, tag:"Bridal", seed:"bridal2",
    desc:"Hand-embellished raw silk choli with a layered net lehenga and dupatta — crafted for the mehndi function.",
    sizes:["S","M","L","XL"] },
  { id:9, name:"Sana Lawn Digital Print", category:"lawn", fabric:"Lawn Cotton", price:3990, oldPrice:null, tag:null, seed:"lawn3",
    desc:"Vibrant digital floral print on soft lawn cotton, with a matching printed dupatta and plain dyed trouser.",
    sizes:["Unstitched","S","M","L","XL"] },
  { id:10, name:"Hareem Chiffon Embroidered", category:"chiffon", fabric:"Pure Chiffon", price:13900, oldPrice:16500, tag:"Sale", seed:"chiffon2",
    desc:"Fully embroidered chiffon shirt with tilla work on the neckline and a hand-finished organza dupatta.",
    sizes:["S","M","L","XL"] },
  { id:11, name:"Amna Silk Jamawar Suit", category:"silk", fabric:"Jamawar Silk", price:19800, oldPrice:null, tag:"New", seed:"silk2",
    desc:"Traditional jamawar weave silk suit, self-woven paisley motifs — a festive classic reimagined for today.",
    sizes:["S","M","L","XL"] },
  { id:12, name:"Laiba Organza Formal", category:"organza", fabric:"Organza", price:11500, oldPrice:null, tag:null, seed:"organza2",
    desc:"Light organza formal with delicate cutwork embroidery, ideal for daytime formal events and dawats.",
    sizes:["S","M","L","XL"] },
  { id:13, name:"Bushra Casual Linen Set", category:"casual", fabric:"Linen Cotton", price:3450, oldPrice:3990, tag:"Sale", seed:"casual2",
    desc:"A relaxed 2-piece linen set, breathable weave, perfect for travel and everyday comfort.",
    sizes:["S","M","L","XL","XXL"] },
  { id:14, name:"Noor Bridal Angrakha", category:"bridal", fabric:"Silk with Kora Dabka", price:71500, oldPrice:null, tag:"Bridal", seed:"bridal3",
    desc:"An angrakha-style bridal ensemble with kora-dabka hand embroidery and a hand-embellished dupatta border.",
    sizes:["S","M","L","XL"] },
  { id:15, name:"Mehak Lawn Embroidered", category:"lawn", fabric:"Lawn with Schiffli Work", price:5490, oldPrice:6490, tag:"Sale", seed:"lawn4",
    desc:"Schiffli embroidered lawn shirt with a chiffon dupatta — a wardrobe staple for weekday get-togethers.",
    sizes:["Unstitched","S","M","L","XL"] },
  { id:16, name:"Sadaf Chiffon Silk Blend", category:"chiffon", fabric:"Chiffon-Silk Blend", price:15200, oldPrice:null, tag:"New", seed:"chiffon3",
    desc:"A chiffon-silk blend shirt with a fuller drape, finished with a hand-embroidered organza dupatta.",
    sizes:["S","M","L","XL"] },
];

const money = n => "Rs. " + n.toLocaleString("en-PK");

let cart = [];        // {id, size, qty}
let activeFilter = "all";
let searchTerm = "";

/* ---------- RENDER PRODUCT CARD ---------- */
function productCard(p){
  return `
    <div class="product-card" data-id="${p.id}">
      <div class="product-thumb">
        ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ""}
        <img src="https://picsum.photos/seed/${p.seed}/500/650" alt="${p.name}" loading="lazy">
      </div>
      <div class="product-info">
        <span class="product-fabric">${p.fabric}</span>
        <span class="product-name">${p.name}</span>
        <div class="product-price">
          ${p.oldPrice ? `<span class="old">${money(p.oldPrice)}</span>` : ""}
          ${money(p.price)}
        </div>
      </div>
    </div>`;
}

function renderGrid(el, list){
  el.innerHTML = list.length
    ? list.map(productCard).join("")
    : `<p style="grid-column:1/-1;text-align:center;color:var(--ink-soft);padding:2rem;">No suits match your search.</p>`;
}

function applyFilters(){
  let list = PRODUCTS;
  if (activeFilter !== "all") list = list.filter(p => p.category === activeFilter);
  if (searchTerm.trim()){
    const q = searchTerm.toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.fabric.toLowerCase().includes(q) || p.category.includes(q));
  }
  renderGrid(document.getElementById("productGrid"), list);
}

/* Section-specific grids (static, not affected by filter/search) */
function renderStaticSections(){
  renderGrid(document.getElementById("lawnGrid"), PRODUCTS.filter(p => p.category === "lawn"));
  renderGrid(document.getElementById("chiffonGrid"), PRODUCTS.filter(p => p.category === "chiffon" || p.category === "silk"));
  renderGrid(document.getElementById("bridalGrid"), PRODUCTS.filter(p => p.category === "bridal"));
}

/* ---------- PRODUCT MODAL ---------- */
const modalOverlay = document.getElementById("modalOverlay");
const modalBody = document.getElementById("modalBody");
let modalSelectedSize = null;
let modalProduct = null;

function openModal(id){
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  modalProduct = p;
  modalSelectedSize = p.sizes[0];

  modalBody.innerHTML = `
    <div class="modal-img">
      <img src="https://picsum.photos/seed/${p.seed}/700/900" alt="${p.name}">
    </div>
    <div class="modal-info">
      <span class="product-fabric">${p.fabric}</span>
      <h2>${p.name}</h2>
      <div class="modal-price">
        ${p.oldPrice ? `<span class="old" style="margin-right:.5rem;">${money(p.oldPrice)}</span>` : ""}
        ${money(p.price)}
      </div>
      <p class="modal-desc">${p.desc}</p>
      <ul class="spec-list">
        <li><span>Fabric</span><span>${p.fabric}</span></li>
        <li><span>Category</span><span style="text-transform:capitalize">${p.category}</span></li>
        <li><span>Pieces</span><span>${p.category === "casual" ? "1 Piece" : "3 Piece (Shirt, Trouser, Dupatta)"}</span></li>
        <li><span>Delivery</span><span>3–6 working days nationwide</span></li>
      </ul>
      <div class="size-row" id="sizeRow">
        ${p.sizes.map((s,i) => `<button class="size-opt ${i===0?"active":""}" data-size="${s}">${s}</button>`).join("")}
      </div>
      <div class="modal-actions">
        <button class="btn btn-primary" id="addToCartBtn">Add to Bag</button>
        <button class="btn btn-outline" id="buyNowBtn">Buy Now</button>
      </div>
    </div>
  `;

  document.querySelectorAll(".size-opt").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".size-opt").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      modalSelectedSize = btn.dataset.size;
    });
  });

  document.getElementById("addToCartBtn").addEventListener("click", () => {
    addToCart(p.id, modalSelectedSize);
  });
  document.getElementById("buyNowBtn").addEventListener("click", () => {
    addToCart(p.id, modalSelectedSize);
    openCart();
    closeModal();
  });

  modalOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal(){
  modalOverlay.classList.remove("open");
  document.body.style.overflow = "";
}

document.getElementById("modalClose").addEventListener("click", closeModal);
modalOverlay.addEventListener("click", e => { if (e.target === modalOverlay) closeModal(); });

/* Delegate clicks on any product card (event delegation, works for dynamically rendered grids) */
document.addEventListener("click", e => {
  const card = e.target.closest(".product-card");
  if (card) openModal(Number(card.dataset.id));
});

/* ---------- CART ---------- */
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartSubtotalEl = document.getElementById("cartSubtotal");

function addToCart(id, size){
  const existing = cart.find(c => c.id === id && c.size === size);
  if (existing) existing.qty += 1;
  else cart.push({ id, size, qty: 1 });
  renderCart();
  showToast("Added to your bag");
}

function removeFromCart(index){
  cart.splice(index, 1);
  renderCart();
}

function renderCart(){
  let subtotal = 0;
  let count = 0;

  if (!cart.length){
    cartItemsEl.innerHTML = `<div class="cart-empty">Your bag is empty.<br>Start adding some suits ✦</div>`;
  } else {
    cartItemsEl.innerHTML = cart.map((c, idx) => {
      const p = PRODUCTS.find(x => x.id === c.id);
      subtotal += p.price * c.qty;
      count += c.qty;
      return `
        <div class="cart-item">
          <img src="https://picsum.photos/seed/${p.seed}/120/150" alt="${p.name}">
          <div class="cart-item-info">
            <h4>${p.name}</h4>
            <p>Size: ${c.size} &nbsp;·&nbsp; Qty: ${c.qty}</p>
            <p>${money(p.price * c.qty)}</p>
            <span class="cart-item-remove" data-idx="${idx}">Remove</span>
          </div>
        </div>`;
    }).join("");
  }

  cartCountEl.textContent = count;
  cartSubtotalEl.textContent = money(subtotal);

  document.querySelectorAll(".cart-item-remove").forEach(el => {
    el.addEventListener("click", () => removeFromCart(Number(el.dataset.idx)));
  });
}

function openCart(){
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}
function closeCart(){
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!cart.length){ showToast("Your bag is empty"); return; }
  showToast("This is a demo — checkout isn't wired to a payment gateway.");
});

/* ---------- TOAST ---------- */
let toastTimer;
function showToast(msg){
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* ---------- FILTER PILLS ---------- */
document.querySelectorAll(".cat-pill").forEach(pill => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".cat-pill").forEach(p => p.classList.remove("active"));
    pill.classList.add("active");
    activeFilter = pill.dataset.filter;
    applyFilters();
    document.getElementById("new-arrivals").scrollIntoView({ behavior:"smooth", block:"start" });
  });
});

/* ---------- SEARCH ---------- */
document.getElementById("searchInput").addEventListener("input", e => {
  searchTerm = e.target.value;
  applyFilters();
});

/* ---------- MOBILE NAV ---------- */
document.getElementById("hamburger").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});
document.querySelectorAll(".nav-links a").forEach(a => {
  a.addEventListener("click", () => document.getElementById("navLinks").classList.remove("open"));
});

/* ---------- NEWSLETTER ---------- */
document.getElementById("newsletterForm").addEventListener("submit", e => {
  e.preventDefault();
  e.target.reset();
  showToast("Subscribed! Welcome to RESHAM ✦");
});

/* ---------- ESC KEY CLOSES OVERLAYS ---------- */
document.addEventListener("keydown", e => {
  if (e.key === "Escape"){ closeModal(); closeCart(); }
});

/* ---------- INIT ---------- */
applyFilters();
renderStaticSections();
renderCart();
