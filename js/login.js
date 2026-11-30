document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.querySelector(".auth-form-side form");
  const submitBtn = document.querySelector(".btn-auth-submit");

  const togglePassBtn = document.getElementById("togglePassword");
  const passInputEl = document.getElementById("passwordInput");

  if (togglePassBtn && passInputEl) {
    togglePassBtn.addEventListener("click", () => {
      const isPassword = passInputEl.getAttribute("type") === "password";
      passInputEl.setAttribute("type", isPassword ? "text" : "password");
      const eyeOpen = togglePassBtn.querySelector(".eye-open");
      const eyeClosed = togglePassBtn.querySelector(".eye-closed");
      if (eyeOpen && eyeClosed) {
        eyeOpen.style.display = isPassword ? "none" : "block";
        eyeClosed.style.display = isPassword ? "block" : "none";
      }
    });
  }

  function validate(e) {
    const emailInput = document.querySelector('.auth-form-side input[type="email"]');
    const passInput = document.getElementById("passwordInput") || document.querySelector('.auth-form-side input[type="password"]') || document.querySelector('.auth-form-side input[type="text"]');

    if (!emailInput || !emailInput.value.trim()) {
      if (e) e.preventDefault();
      alert("Silakan masukkan alamat email Anda untuk melanjutkan masuk.");
      if (emailInput) emailInput.focus();
      return false;
    }

    if (!passInput || !passInput.value.trim()) {
      if (e) e.preventDefault();
      alert("Silakan ketikkan kata sandi akun Anda.");
      if (passInput) passInput.focus();
      return false;
    }

    return true;
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      validate(e);
    });
  }

  if (submitBtn && submitBtn.tagName.toLowerCase() === "a") {
    submitBtn.addEventListener("click", (e) => {
      validate(e);
    });
  }
});
