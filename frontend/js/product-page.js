const params = new URLSearchParams(window.location.search);
const productId = params.get("id");
const qtyEl = document.getElementById("qty");
let product;

function toast(msg, type = "error") {
  if (window.showToast) return window.showToast(msg, type);
  console.log(type, msg);
}

async function loadProduct() {
  product = await hdApi.api(`/products/${productId}`);
  document.getElementById("p-name").textContent = product.name;
  document.getElementById("p-price").textContent = `₹${product.price}`;
  document.getElementById("p-desc").textContent =
    product.description || "No description";
  document.getElementById("p-img").src =
    product.image || "https://via.placeholder.com/400";

  // Show availability status (not stock count) for customers.
  // Only admin users will see the numeric stock count.
  const statusEl = document.getElementById("p-status");
  const isAvailable = product.stock > 0;
  statusEl.textContent = isAvailable ? "Available" : "Unavailable";
  statusEl.className = `status ${isAvailable ? "available" : "unavailable"}`;

  // Show numeric stock only to admins
  const currentUser = hdApi.currentUser();
  if (currentUser && currentUser.role === "admin") {
    let stockEl = document.getElementById("p-stock");
    if (!stockEl) {
      stockEl = document.createElement("div");
      stockEl.id = "p-stock";
      stockEl.style = "margin-bottom: 12px; color: var(--muted);";
      statusEl.insertAdjacentElement("afterend", stockEl);
    }
    stockEl.textContent = `In stock: ${product.stock}`;
  } else {
    const s = document.getElementById("p-stock");
    if (s) s.remove();
  }

  // Disable add to cart if unavailable
  const addCartBtn = document.getElementById("add-cart");
  if (!isAvailable) {
    addCartBtn.disabled = true;
    addCartBtn.textContent = "Out of Stock";
  }
}

function updateQty(delta) {
  let v = parseInt(qtyEl.value, 10) + delta;
  if (v < 1) v = 1;
  if (v > product.stock) {
    v = product.stock;
    toast(`Only ${product.stock} items available.`, "error");
  }
  qtyEl.value = v;
}

document.getElementById("btn-minus").onclick = () => updateQty(-1);
document.getElementById("btn-plus").onclick = () => updateQty(1);

document.getElementById("add-cart").onclick = async () => {
  const user = hdApi.currentUser();
  if (!user) {
    toast("Please login to add items to cart", "error");
    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);
    return;
  }

  const qty = parseInt(qtyEl.value, 10);

  // Validate stock availability
  if (qty > product.stock) {
    toast(`Only ${product.stock} items available.`, "error");
    qtyEl.value = product.stock;
    return;
  }

  const cart = JSON.parse(localStorage.getItem("hd_cart") || "[]");
  const existing = cart.find((c) => c.productId === product._id);

  if (existing) {
    const newQty = existing.qty + qty;
    if (newQty > product.stock) {
      toast(`Only ${product.stock} items available in total.`, "error");
      return;
    }
    existing.qty = newQty;
  } else {
    cart.push({
      productId: product._id,
      name: product.name,
      price: product.price,
      qty,
      stock: product.stock,
      image: product.image,
    });
  }

  localStorage.setItem("hd_cart", JSON.stringify(cart));
  toast("Added to cart!", "success");
};

loadProduct().catch((err) =>
  toast(err.message || "Failed to load product", "error")
);
