// Data produk contoh
const products = [
  { id: 1, name: "Produk A", price: 150000, desc: "Produk A berkualitas tinggi untuk kebutuhan Anda.", img: "https://via.placeholder.com/300x200?text=Produk+A" },
  { id: 2, name: "Produk B", price: 200000, desc: "Produk B unggulan dengan desain modern.", img: "https://via.placeholder.com/300x200?text=Produk+B" },
  { id: 3, name: "Produk C", price: 175000, desc: "Produk C dengan harga bersahabat dan kualitas bagus.", img: "https://via.placeholder.com/300x200?text=Produk+C" },
];

// Load keranjang dari localStorage
function loadCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}
function updateCartCount() {
  const cart = loadCart();
  const count = cart.reduce((a, b) => a + b.qty, 0);
  const el = document.getElementById("cart-count");
  if (el) el.textContent = count;
}

// --- Halaman Beranda ---
const productList = document.getElementById("product-list");
if (productList) {
  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <div class="info">
        <h3>${p.name}</h3>
        <p>Rp ${p.price.toLocaleString("id-ID")}</p>
        <a href="product.html?id=${p.id}" class="btn">Lihat Detail</a>
      </div>`;
    productList.appendChild(div);
  });
  updateCartCount();
}

// --- Halaman Detail Produk ---
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");
if (productId) {
  const product = products.find(p => p.id == productId);
  if (product) {
    document.getElementById("detail-image").src = product.img;
    document.getElementById("detail-title").textContent = product.name;
    document.getElementById("detail-desc").textContent = product.desc;
    document.getElementById("detail-price").textContent =
      `Rp ${product.price.toLocaleString("id-ID")}`;
    document.getElementById("add-cart").onclick = () => addToCart(product.id);
  }
  updateCartCount();
}

// --- Fungsi tambah ke keranjang ---
function addToCart(id) {
  let cart = loadCart();
  const found = cart.find(i => i.id === id);
  if (found) found.qty += 1;
  else cart.push({ id, qty: 1 });
  saveCart(cart);
  updateCartCount();
  alert("Produk berhasil ditambahkan ke keranjang!");
}

// --- Halaman Keranjang ---
const cartItemsEl = document.getElementById("cart-items");
if (cartItemsEl) {
  const cart = loadCart();
  if (cart.length === 0) {
    cartItemsEl.innerHTML = "<p>Keranjang Anda kosong.</p>";
  } else {
    let total = 0;
    cartItemsEl.innerHTML = "";
    cart.forEach(item => {
      const prod = products.find(p => p.id === item.id);
      const subtotal = prod.price * item.qty;
      total += subtotal;
      const div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `
        <div>${prod.name} (x${item.qty})</div>
        <div>Rp ${subtotal.toLocaleString("id-ID")}</div>`;
      cartItemsEl.appendChild(div);
    });
    document.getElementById("cart-total").textContent = "Rp " + total.toLocaleString("id-ID");
  }
  updateCartCount();
}

// --- Checkout ---
const form = document.getElementById("checkout-form");
if (form) {
  form.onsubmit = e => {
    e.preventDefault();
    localStorage.removeItem("cart");
    alert("Terima kasih, pesanan Anda telah diterima!");
    window.location.href = "index.html";
  };
}