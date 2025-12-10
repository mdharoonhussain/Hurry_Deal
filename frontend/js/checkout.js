const checkoutForm = document.getElementById("checkout-form");
const paymentSelect = document.getElementById("payment");
const summaryEl = document.getElementById("summary");

function renderSummary() {
  const cart = JSON.parse(localStorage.getItem("hd_cart") || "[]");
  let subtotal = 0;
  cart.forEach((i) => (subtotal += i.price * i.qty));
  const user = hdApi.currentUser();
  const discount = user?.isNewUser ? subtotal * 0.1 : 0;
  const total = subtotal - discount;
  summaryEl.innerHTML = `
    <p>Subtotal: ₹${subtotal.toFixed(2)}</p>
    <p>Discount: ₹${discount.toFixed(2)}</p>
    <p><strong>Total: ₹${total.toFixed(2)}</strong></p>
  `;
}

checkoutForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const user = hdApi.currentUser();
  if (!user) {
    if (window.showToast) window.showToast("Login required", "error");
    return;
  }
  const cart = JSON.parse(localStorage.getItem("hd_cart") || "[]");
  if (!cart.length) {
    if (window.showToast) window.showToast("Cart empty", "error");
    return;
  }
  const payload = {
    items: cart.map((c) => ({ productId: c.productId, qty: c.qty })),
    address: checkoutForm.address.value,
    phone: checkoutForm.phone.value,
    paymentMethod: paymentSelect.value,
  };
  try {
    await hdApi.api("/orders", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    localStorage.removeItem("hd_cart");
    if (window.showToast) window.showToast("Order placed!", "success");
    else console.log("Order placed!");
    window.location.href = "index.html";
  } catch (err) {
    if (window.showToast) window.showToast(err.message, "error");
    else console.error(err.message);
  }
});

renderSummary();
