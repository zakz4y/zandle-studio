document.addEventListener("DOMContentLoaded", () => {
  const toggles = document.querySelectorAll(".tombol-tampil-kata-sandi");
  toggles.forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = btn.previousElementSibling;
      if (!input) return;
      const isPassword = input.getAttribute("type") === "password";
      input.setAttribute("type", isPassword ? "text" : "password");
      btn.setAttribute("aria-label", isPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi");

      const eyeIcon = btn.querySelector(".eye-icon");
      if (eyeIcon) {
        eyeIcon.src = isPassword ? "assets/icons/eye-off.svg" : "assets/icons/eye.svg";
      }
    });
  });

  const tombolUnggahFoto = document.getElementById("uploadPhotoBtn");
  if (tombolUnggahFoto) {
    tombolUnggahFoto.addEventListener("click", () => {
      alert("Fitur upload foto tidak tersedia.");
    });
  }

  const formProfil = document.getElementById("profileForm");
  if (formProfil) {
    formProfil.addEventListener("submit", (e) => {
      e.preventDefault();
      const adminName = document.getElementById("adminName")?.value || "Much Aqilla Al - Hayyu";
      alert("Data profil untuk " + adminName + " berhasil diperbarui.");
    });
  }
});
