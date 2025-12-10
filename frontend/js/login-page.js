const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const tabLogin = document.getElementById("tab-login");
const tabSignup = document.getElementById("tab-signup");
const loginPane = document.getElementById("login-pane");
const signupPane = document.getElementById("signup-pane");
const switchToSignup = document.getElementById("switch-to-signup");
const switchToLogin = document.getElementById("switch-to-login");

function toast(msg, type = "error") {
  if (window.showToast) return window.showToast(msg, type);
  console.log(type, msg);
}

function switchTab(target) {
  if (target === "login") {
    tabLogin?.classList.add("active");
    tabSignup?.classList.remove("active");
    loginPane?.classList.remove("hidden");
    signupPane?.classList.add("hidden");
  } else {
    tabSignup?.classList.add("active");
    tabLogin?.classList.remove("active");
    signupPane?.classList.remove("hidden");
    loginPane?.classList.add("hidden");
  }
}

tabLogin?.addEventListener("click", () => switchTab("login"));
tabSignup?.addEventListener("click", () => switchTab("signup"));

switchToSignup?.addEventListener("click", (e) => {
  e.preventDefault();
  switchTab("signup");
});

switchToLogin?.addEventListener("click", (e) => {
  e.preventDefault();
  switchTab("login");
});

/* ----------------------------- */
/* LOGIN SUBMIT                  */
/* ----------------------------- */
loginForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    await hdApi.login(loginForm.email.value, loginForm.password.value);
    toast("Login successful!", "success");
    setTimeout(() => {
      window.location.href = "index.html";
    }, 500);
  } catch (err) {
    toast(err.message || "Login failed", "error");
  }
});

/* ----------------------------- */
/* SIGNUP SUBMIT                 */
/* ----------------------------- */
registerForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    await hdApi.register({
      name: registerForm.name.value,
      email: registerForm.email.value,
      phone: registerForm.phone.value,
      password: registerForm.password.value,
    });

    toast("Account created! Redirecting...", "success");
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);
  } catch (err) {
    toast(err.message || "Signup failed", "error");
  }
});

/* ----------------------------- */
/* PASSWORD SHOW/HIDE FEATURE   */
/* ----------------------------- */
document.querySelectorAll(".toggle-eye").forEach((icon) => {
  icon.addEventListener("click", () => {
    const id = icon.getAttribute("data-target");
    const input = document.getElementById(id);

    if (input.type === "password") {
      input.type = "text";
      icon.textContent = "🙈";
    } else {
      input.type = "password";
      icon.textContent = "👁️";
    }
  });
});
