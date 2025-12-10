const form = document.getElementById("admin-login-form");
const popup = document.getElementById("popup-modal");
const popupMsg = document.getElementById("popup-message");

// FUNCTION: Show popup
function showPopup(message, type = "success") {
  popup.classList.remove("hidden");
  popup.classList.remove("success", "error");
  popup.classList.add(type);
  popupMsg.textContent = message;
}

// FUNCTION: Hide popup
function hidePopup() {
  popup.classList.add("hidden");
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  try {
    await hdApi.login(form.email.value, form.password.value);
    const user = hdApi.currentUser();

    // Not admin → show popup error
    if (user.role !== "admin") {
      showPopup("Access Denied. Admin Only!", "error");

      setTimeout(() => {
        hidePopup();
        hdApi.logout();
      }, 1500);

      return;
    }

    // SUCCESS → Show success popup
    showPopup("Admin logged in successfully!", "success");

    // Redirect after delay
    setTimeout(() => {
      hidePopup();
      window.location.href = "admin-dashboard.html";
    }, 1500);
  } catch (err) {
    // WRONG PASSWORD → popup error
    showPopup("Incorrect password. Access denied!", "error");

    setTimeout(() => {
      hidePopup();
    }, 1500);
  }
});

// Password Eye Toggle
document.querySelectorAll(".toggle-eye").forEach((icon) => {
  icon.addEventListener("click", () => {
    const input = document.getElementById(icon.dataset.target);

    if (input.type === "password") {
      input.type = "text";
      icon.textContent = "🙈";
    } else {
      input.type = "password";
      icon.textContent = "👁️";
    }
  });
});
