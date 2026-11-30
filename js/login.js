document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.querySelector(".auth-form-side form");
  const submitButton = document.querySelector(".btn-auth-submit");

  const passwordToggle = document.getElementById("togglePassword");
  const passwordInput = document.getElementById("passwordInput");

  if (passwordToggle && passwordInput) {
    passwordToggle.addEventListener("click", () => {
      const isPassword = passwordInput.getAttribute("type") === "password";
      passwordInput.setAttribute("type", isPassword ? "text" : "password");
      const eyeOpen = passwordToggle.querySelector(".eye-open");
      const eyeClosed = passwordToggle.querySelector(".eye-closed");
      if (eyeOpen && eyeClosed) {
        eyeOpen.style.display = isPassword ? "none" : "block";
        eyeClosed.style.display = isPassword ? "block" : "none";
      }
    });
  }

  function validateLogin(event) {
    const emailInput = document.querySelector('.auth-form-side input[type="email"]');
    const passwordField = document.getElementById("passwordInput") || document.querySelector('.auth-form-side input[type="password"]') || document.querySelector('.auth-form-side input[type="text"]');

    if (!emailInput || !emailInput.value.trim()) {
      if (event) event.preventDefault();
      alert("Silakan masukkan alamat email Anda untuk melanjutkan masuk.");
      if (emailInput) emailInput.focus();
      return false;
    }

    if (!passwordField || !passwordField.value.trim()) {
      if (event) event.preventDefault();
      alert("Silakan ketikkan kata sandi akun Anda.");
      if (passwordField) passwordField.focus();
      return false;
    }

    return true;
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      validateLogin(event);
    });
  }

  if (submitButton && submitButton.tagName.toLowerCase() === "a") {
    submitButton.addEventListener("click", (event) => {
      validateLogin(event);
    });
  }
});
