document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.querySelector(".auth-form-side form");
  const submitButton = document.querySelector(".btn-auth-submit");

  const passwordToggle = document.querySelector(".password-toggle");
  const passwordInput = document.getElementById("registerPassword");

  if (passwordToggle && passwordInput) {
    passwordToggle.addEventListener("click", () => {
      const isPassword = passwordInput.type === "password";
      passwordInput.type = isPassword ? "text" : "password";
      const eyeOpen = passwordToggle.querySelector(".eye-open");
      const eyeClosed = passwordToggle.querySelector(".eye-closed");
      if (eyeOpen && eyeClosed) {
        eyeOpen.style.display = isPassword ? "none" : "block";
        eyeClosed.style.display = isPassword ? "block" : "none";
      }
    });
  }

  function validateRegistration(event) {
    const nameInput = document.querySelector('.auth-form-side input[type="text"]');
    const emailInput = document.querySelector('.auth-form-side input[type="email"]');
    const passInput = document.querySelector('.auth-form-side input[type="password"]');
    const termsCheckbox = document.getElementById("terms");

    if (!nameInput || !nameInput.value.trim()) {
      if (event) event.preventDefault();
      alert("Silakan masukkan nama lengkap Anda untuk pendaftaran.");
      if (nameInput) nameInput.focus();
      return false;
    }

    if (!emailInput || !emailInput.value.trim()) {
      if (event) event.preventDefault();
      alert("Silakan masukkan alamat email yang valid.");
      if (emailInput) emailInput.focus();
      return false;
    }

    if (!passInput || passInput.value.length < 8) {
      if (event) event.preventDefault();
      alert("Kata sandi minimal harus terdiri dari 8 karakter.");
      if (passInput) passInput.focus();
      return false;
    }

    if (termsCheckbox && !termsCheckbox.checked) {
      if (event) event.preventDefault();
      alert("Anda harus menyetujui Syarat & Ketentuan serta Kebijakan Privasi Zandle Studio.");
      termsCheckbox.focus();
      return false;
    }

    return true;
  }

  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      validateRegistration(e);
    });
  }

  if (submitButton && submitButton.tagName.toLowerCase() === "a") {
    submitButton.addEventListener("click", (e) => {
      validateRegistration(e);
    });
  }
});
