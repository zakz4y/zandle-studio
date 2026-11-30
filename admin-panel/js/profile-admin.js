document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".password-btn");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const input = button.previousElementSibling;
      if (!input) return;
      const isPassword = input.getAttribute("type") === "password";
      input.setAttribute("type", isPassword ? "text" : "password");
      button.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");

      const eyeIcon = button.querySelector(".eye-icon");
      if (eyeIcon) {
        eyeIcon.src = isPassword ? "assets/icons/eye-off.svg" : "assets/icons/eye.svg";
      }
    });
  });

  const photoBtn = document.getElementById("uploadPhotoBtn");
  if (photoBtn) {
    photoBtn.addEventListener("click", () => {
      alert("Fitur upload foto tidak tersedia.");
    });
  }

  const profileForm = document.getElementById("profileForm");
  if (profileForm) {
    profileForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const adminName = document.getElementById("adminName")?.value || "Much Aqilla Al - Hayyu";
      alert("Data profil untuk " + adminName + " berhasil diperbarui.");
    });
  }
});
