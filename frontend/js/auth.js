const btnLogin = document.getElementById('btn-login');
const btnAdmin = document.getElementById('btn-admin');
const btnCart = document.getElementById('btn-cart');
const btnLogout = document.getElementById('btn-logout');
const userName = document.getElementById('user-name');

function refreshHeader() {
  const u = hdApi.currentUser();
  const loggedIn = !!u;
  if (btnLogin) btnLogin.classList.toggle('hidden', loggedIn);
  if (btnAdmin) btnAdmin.classList.toggle('hidden', loggedIn);
  if (btnCart) btnCart.classList.toggle('hidden', !loggedIn);
  if (btnLogout) btnLogout.classList.toggle('hidden', !loggedIn);
  if (userName) {
    userName.classList.toggle('hidden', !loggedIn);
    if (loggedIn) userName.textContent = u.name;
  }
}

btnLogout?.addEventListener('click', () => {
  hdApi.logout();
  refreshHeader();
  window.location.reload();
});

// Refresh header on page load
refreshHeader();

