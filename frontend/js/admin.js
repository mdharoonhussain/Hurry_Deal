const productsEl = document.getElementById("admin-products");
const ordersEl = document.getElementById("admin-orders");
const productForm = document.getElementById("product-form");

function ensureAdmin() {
  const user = hdApi.currentUser();
  if (!user || user.role !== "admin") {
    if (window.showToast) window.showToast("Access Restricted.", "error");
    else console.error("Access Restricted.");
    window.location.href = "admin-login.html";
  }
}

async function loadProducts() {
  const items = await hdApi.api("/products");
  productsEl.innerHTML = "";
  items.forEach((p) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${p.name}</td>
      <td>₹${p.price}</td>
      <td>${p.stock}</td>
      <td>
        <button class="btn secondary" data-id="${p._id}" data-action="edit">Edit</button>
        <button class="btn danger" data-id="${p._id}" data-action="delete">Delete</button>
      </td>
    `;
    productsEl.appendChild(row);
  });
}

productsEl.onclick = async (e) => {
  const action = e.target.dataset.action;
  const id = e.target.dataset.id;
  if (!action) return;
  if (action === "delete") {
    await hdApi.api(`/products/${id}`, { method: "DELETE" });
    return loadProducts();
  }
  if (action === "edit") {
    const name = prompt("Name");
    const price = Number(prompt("Price"));
    const stock = Number(prompt("Stock"));
    await hdApi.api(`/products/${id}`, {
      method: "PUT",
      body: JSON.stringify({ name, price, stock }),
    });
    return loadProducts();
  }
};

productForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const payload = {
    name: productForm.name.value,
    price: Number(productForm.price.value),
    category: productForm.category.value,
    stock: Number(productForm.stock.value),
    description: productForm.description.value,
    image: productForm.image.value,
  };
  await hdApi.api("/products", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  productForm.reset();
  loadProducts();
});

async function loadOrders() {
  const orders = await hdApi.api("/admin/orders");
  ordersEl.innerHTML = "";
  orders.forEach((o) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${o._id}</td>
      <td>${o.items.map((i) => `${i.qty}x ${i.name}`).join(", ")}</td>
      <td>${o.orderStatus}</td>
      <td>
        <button class="btn secondary" data-id="${
          o._id
        }" data-status="Picked Up">Picked</button>
        <button class="btn secondary" data-id="${
          o._id
        }" data-status="Delivered">Delivered</button>
      </td>
    `;
    ordersEl.appendChild(row);
  });
}

ordersEl.onclick = async (e) => {
  const status = e.target.dataset.status;
  const id = e.target.dataset.id;
  if (!status) return;
  await hdApi.api(`/admin/orders/${id}/status`, {
    method: "PUT",
    body: JSON.stringify({ status }),
  });
  loadOrders();
};

ensureAdmin();
loadProducts().catch((err) => {
  if (window.showToast) window.showToast(err.message, "error");
  else console.error(err);
});
loadOrders().catch((err) => {
  if (window.showToast) window.showToast(err.message, "error");
  else console.error(err);
});

