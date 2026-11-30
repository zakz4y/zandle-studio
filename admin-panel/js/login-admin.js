document.addEventListener("DOMContentLoaded", () => {
  const passwordBtn = document.getElementById("passwordToggle");
  const passwordInput = document.getElementById("adminPassword");

  if (passwordBtn && passwordInput) {
    passwordBtn.addEventListener("click", () => {
      const isPassword = passwordInput.type === "password";
      passwordInput.type = isPassword ? "text" : "password";
      passwordBtn.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
      passwordBtn.querySelector(".eye-icon").style.display = isPassword ? "none" : "block";
      passwordBtn.querySelector(".eye-off-icon").style.display = isPassword ? "block" : "none";
    });
  }

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
      event.preventDefault();
      window.location.href = "dashboard-admin.html";
    });
  }
});
