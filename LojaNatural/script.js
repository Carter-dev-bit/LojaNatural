// 1) Troque pelo WhatsApp da loja (Brasil): 55 + DDD + número (sem espaços)
const WHATS_NUMBER = "5585998554871";

const products = [
  { id: 1, name: "Chimichurri", price: 18.90, category: "tempero", unit: "500g", img: "https://picsum.photos/seed/granola/600/400" },
  { id: 2, name: "Lemon Peper", price: 9.50, category: "tempero", unit: "20 sachês", img: "https://picsum.photos/seed/tea/600/400" },
  { id: 3, name: "Pega Marido", price: 24.90, category: "tempero", unit: "300ml", img: "https://picsum.photos/seed/honey/600/400" },
  { id: 4, name: "Pega Esposa", price: 22.00, category: "tempero", unit: "250g", img: "https://picsum.photos/seed/nuts/600/400" },
  { id: 5, name: "Ana Maria", price: 22.00, category: "tempero", unit: "250g", img: "https://picsum.photos/seed/nuts/600/400" },
  { id: 6, name: "Tempero/Feijão", price: 22.00, category: "tempero", unit: "250g", img: "https://picsum.photos/seed/nuts/600/400" },
  { id: 7, name: "Tempero/Baiano", price: 22.00, category: "tempero", unit: "250g", img: "https://picsum.photos/seed/nuts/600/400" },
  { id: 8, name: "Papicra Doce", price: 22.00, category: "tempero", unit: "250g", img: "https://picsum.photos/seed/nuts/600/400" },
  { id: 9, name: "Paprica Defumada", price: 22.00, category: "tempero", unit: "250g", img: "https://picsum.photos/seed/nuts/600/400" },
  { id: 10, name: "Paprica Picante", price: 22.00, category: "tempero", unit: "250g", img: "https://picsum.photos/seed/nuts/600/400" },
  { id: 11, name: "Edu Guedes", price: 22.00, category: "tempero", unit: "250g", img: "https://picsum.photos/seed/nuts/600/400" },
  { id: 12, name: "Alho Frito", price: 22.00, category: "tempero", unit: "250g", img: "https://picsum.photos/seed/nuts/600/400" },
  { id: 13, name: "Orégano", price: 22.00, category: "tempero", unit: "250g", img: "https://picsum.photos/seed/nuts/600/400" },
  { id: 14, name: "Açafrão", price: 22.00, category: "tempero", unit: "250g", img: "https://picsum.photos/seed/nuts/600/400" },
];

const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const grid = document.getElementById("grid");
const search = document.getElementById("search");
const category = document.getElementById("category");

const drawer = document.getElementById("drawer");
const backdrop = document.getElementById("backdrop");
const openCart = document.getElementById("openCart");
const closeCart = document.getElementById("closeCart");

const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const subtotalEl = document.getElementById("subtotal");

const address = document.getElementById("address");
const deliveryFee = document.getElementById("deliveryFee");
const customerName = document.getElementById("customerName");
const whatsBtn = document.getElementById("whatsBtn");


let cart = JSON.parse(localStorage.getItem("cart_natural")) || {}; // {id: qty}

function saveCart() {
  localStorage.setItem("cart_natural", JSON.stringify(cart));
}

function openDrawer() {
  drawer.classList.add("open");
  backdrop.classList.add("show");
  document.body.style.overflow = "hidden";
}
function closeDrawer() {
  drawer.classList.remove("open");
  backdrop.classList.remove("show");
  document.body.style.overflow = "auto";
}

openCart.onclick = () => { renderCart(); openDrawer(); };
closeCart.onclick = closeDrawer;
backdrop.onclick = closeDrawer;



function filteredProducts() {
  const term = (search.value || "").toLowerCase().trim();
  const cat = category.value;
  return products.filter(p => {
    const okTerm = !term || p.name.toLowerCase().includes(term);
    const okCat = (cat === "all") || (p.category === cat);
    return okTerm && okCat;
  });
}

function renderGrid() {
  grid.innerHTML = "";
  filteredProducts().forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <div class="pad">
        <h3>${p.name}</h3>
        <p class="meta">${p.unit} • <span class="price">${brl(p.price)}</span></p>
        <div class="btns">
          <button class="btn" data-add="${p.id}">Adicionar</button>
          <button class="btn outline" data-remove="${p.id}">Remover</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll("[data-add]").forEach(btn => {
    btn.onclick = () => addToCart(+btn.dataset.add);
  });
  grid.querySelectorAll("[data-remove]").forEach(btn => {
    btn.onclick = () => removeFromCart(+btn.dataset.remove);
  });
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  updateCartBadge();
}

function removeFromCart(id) {
  if (!cart[id]) return;
  cart[id] -= 1;
  if (cart[id] <= 0) delete cart[id];
  saveCart();
  updateCartBadge();
}

function updateCartBadge() {
  const totalItems = Object.values(cart).reduce((a,b)=>a+b,0);
  cartCountEl.textContent = totalItems;
}

function cartSubtotal() {
  let s = 0;
  for (const [id, qty] of Object.entries(cart)) {
    const p = products.find(x => x.id === +id);
    if (p) s += p.price * qty;
  }
  return s;
}

function renderCart() {
  cartItemsEl.innerHTML = "";
  const entries = Object.entries(cart);
  if (entries.length === 0) {
    cartItemsEl.innerHTML = `<p style="color:#b6c8bd">Seu carrinho está vazio.</p>`;
    subtotalEl.textContent = brl(0);
    return;
  }

  entries.forEach(([id, qty]) => {
    const p = products.find(x => x.id === +id);
    if (!p) return;
    const row = document.createElement("div");
    row.className = "item";
    row.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <div style="flex:1">
        <h4>${p.name}</h4>
        <small>${p.unit} • ${brl(p.price)}</small>
        <div class="qty">
          <button class="qbtn" data-dec="${p.id}">-</button>
          <strong>${qty}</strong>
          <button class="qbtn" data-inc="${p.id}">+</button>
          <button class="trash" title="Remover tudo" data-del="${p.id}">🗑️</button>
        </div>
      </div>
    `;
    cartItemsEl.appendChild(row);
  });

  cartItemsEl.querySelectorAll("[data-inc]").forEach(b => b.onclick = () => { addToCart(+b.dataset.inc); renderCart(); });
  cartItemsEl.querySelectorAll("[data-dec]").forEach(b => b.onclick = () => { removeFromCart(+b.dataset.dec); renderCart(); });
  cartItemsEl.querySelectorAll("[data-del]").forEach(b => b.onclick = () => { delete cart[+b.dataset.del]; saveCart(); updateCartBadge(); renderCart(); });

  const sub = cartSubtotal();
  subtotalEl.textContent = brl(sub);
}


function buildWhatsMessage() {
  const name = customerName.value.trim();

  const lines = [];
  lines.push("Olá, quero fazer um pedido");
  lines.push("");

  let total = 0;

  for (const [id, qty] of Object.entries(cart)) {
    const p = products.find(x => x.id === Number(id));
    if (!p) continue;

    const itemTotal = p.price * qty;
    total += itemTotal;

    lines.push(`• ${qty}x ${p.name} - ${brl(itemTotal)}`);
  }

  lines.push("");
  lines.push(`Total do pedido: ${brl(total)}`);
  lines.push("");
  lines.push("Endereço de entrega:");
  lines.push(address.value.trim());

  if (name) {
    lines.push("");
    lines.push(`Nome: ${name}`);
  }

  return lines.join("\n");
}

if (whatsBtn) {
  whatsBtn.onclick = () => {
    if (Object.keys(cart).length === 0) {
      alert("Seu carrinho está vazio.");
      return;
    }

    if (!address || !address.value.trim()) {
      alert("Informe o endereço de entrega.");
      return;
    }

    const msg = encodeURIComponent(buildWhatsMessage());
    const url = `https://wa.me/${WHATS_NUMBER}?text=${msg}`;
    window.open(url, "_blank");
  };
}

window.addEventListener("load", () => {
  const introScreen = document.getElementById("introScreen");

  setTimeout(() => {
    introScreen.style.opacity = "0";
    introScreen.style.transition = "opacity 0.8s ease";
  }, 2000);

  setTimeout(() => {
    introScreen.style.display = "none";
  }, 1500);
});






search.oninput = renderGrid;
category.onchange = renderGrid;

updateCartBadge();
renderGrid();