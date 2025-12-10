const cartList = document.getElementById('cart-list');
const totalEl = document.getElementById('cart-total');
const discountBanner = document.getElementById('discount-banner');

function toast(msg, type = 'error') {
  if (window.showToast) return window.showToast(msg, type);
  console.log(type, msg);
}

function renderCart() {
  const user = hdApi.currentUser();
  const cart = JSON.parse(localStorage.getItem('hd_cart') || '[]');
  cartList.innerHTML = '';
  
  if (!cart.length) {
    cartList.innerHTML = '<div class="section"><p style="text-align: center; color: var(--muted);">Your cart is empty. <a href="index.html" style="color: var(--primary);">Start shopping</a></p></div>';
    totalEl.textContent = '₹0.00';
    discountBanner.classList.add('hidden');
    return;
  }
  
  let total = 0;
  cart.forEach((item, idx) => {
    total += item.price * item.qty;
    const row = document.createElement('div');
    row.className = 'section';
    row.innerHTML = `
      <div class="flex" style="justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
        <div>
          <strong>${item.name}</strong><br/>
          <span style="color: var(--muted);">₹${item.price} x ${item.qty} = ₹${(item.price * item.qty).toFixed(2)}</span>
        </div>
        <div class="flex gap">
          <button class="btn ghost" data-action="minus" data-idx="${idx}">-</button>
          <span style="min-width: 30px; text-align: center;">${item.qty}</span>
          <button class="btn ghost" data-action="plus" data-idx="${idx}">+</button>
          <button class="btn danger" data-action="remove" data-idx="${idx}">Remove</button>
        </div>
      </div>
    `;
    cartList.appendChild(row);
  });
  
  if (user?.isNewUser) discountBanner.classList.remove('hidden');
  else discountBanner.classList.add('hidden');
  totalEl.textContent = `₹${total.toFixed(2)}`;
}

cartList.onclick = (e) => {
  const action = e.target.dataset.action;
  if (!action) return;
  const idx = Number(e.target.dataset.idx);
  const cart = JSON.parse(localStorage.getItem('hd_cart') || '[]');
  const item = cart[idx];
  if (!item) return;
  
  if (action === 'minus') {
    item.qty = Math.max(1, item.qty - 1);
    toast('Quantity updated', 'success');
  }
  if (action === 'plus') {
    if (item.qty >= (item.stock || 99)) {
      toast(`Only ${item.stock || 99} items available.`, 'error');
      return;
    }
    item.qty = Math.min(item.qty + 1, item.stock || 99);
    toast('Quantity updated', 'success');
  }
  if (action === 'remove') {
    cart.splice(idx, 1);
    toast('Item removed from cart', 'success');
  }
  localStorage.setItem('hd_cart', JSON.stringify(cart));
  renderCart();
};

function toast(msg, type = 'error') {
  if (window.showToast) return window.showToast(msg, type);
  console.log(type, msg);
}

document.getElementById('go-checkout').onclick = () => {
  if (!hdApi.currentUser()) {
    toast('Please login to checkout', 'error');
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 1500);
    return;
  }
  const cart = JSON.parse(localStorage.getItem('hd_cart') || '[]');
  if (!cart.length) {
    toast('Your cart is empty', 'error');
    return;
  }
  window.location.href = 'checkout.html';
};

renderCart();

