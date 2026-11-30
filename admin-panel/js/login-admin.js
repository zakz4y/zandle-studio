document.addEventListener("DOMContentLoaded", () => {
  const tombolTampilkanKataSandi = document.getElementById("adminPasswordToggle");
  const masukanKataSandi = document.getElementById("adminPassword");

  if (tombolTampilkanKataSandi && masukanKataSandi) {
    tombolTampilkanKataSandi.addEventListener("click", () => {
      const isPassword = masukanKataSandi.getAttribute("type") === "password";
      masukanKataSandi.setAttribute("type", isPassword ? "text" : "password");
      tombolTampilkanKataSandi.setAttribute("aria-label", isPassword ? "Sembunyikan password" : "Tampilkan password");

      const ikonMata = tombolTampilkanKataSandi.querySelector(".eye-icon");
      const ikonMataTertutup = tombolTampilkanKataSandi.querySelector(".eye-off-icon");
      if (ikonMata && ikonMataTertutup) {
        ikonMata.style.display = isPassword ? "none" : "block";
        ikonMataTertutup.style.display = isPassword ? "block" : "none";
      }
    });
  }

  const loginForm = document.getElementById("adminLoginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
      e.preventDefault();
      window.location.href = "dashboard-admin.html";
    });
  }
});
