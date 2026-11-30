document.addEventListener("DOMContentLoaded", () => {
  const formMasuk = document.querySelector(".sisi-form-masuk form");
  const tombolKirim = document.querySelector(".btn-auth-submit");

  const tombolTampilKataSandi = document.getElementById("togglePassword");
  const masukanKataSandi = document.getElementById("passwordInput");

  if (tombolTampilKataSandi && masukanKataSandi) {
    tombolTampilKataSandi.addEventListener("click", () => {
      const sedangKataSandi = masukanKataSandi.getAttribute("type") === "password";
      masukanKataSandi.setAttribute("type", sedangKataSandi ? "text" : "password");
      const ikonMataTerbuka = tombolTampilKataSandi.querySelector(".eye-open");
      const ikonMataTertutup = tombolTampilKataSandi.querySelector(".eye-closed");
      if (ikonMataTerbuka && ikonMataTertutup) {
        ikonMataTerbuka.style.display = sedangKataSandi ? "none" : "block";
        ikonMataTertutup.style.display = sedangKataSandi ? "block" : "none";
      }
    });
  }

  function periksaIsianMasuk(kejadian) {
    const masukanEmail = document.querySelector('.auth-form-side input[type="email"]');
    const masukanKataSandiForm = document.getElementById("passwordInput") || document.querySelector('.auth-form-side input[type="password"]') || document.querySelector('.auth-form-side input[type="text"]');

    if (!masukanEmail || !masukanEmail.value.trim()) {
      if (kejadian) kejadian.preventDefault();
      alert("Silakan masukkan alamat email Anda untuk melanjutkan masuk.");
      if (masukanEmail) masukanEmail.focus();
      return false;
    }

    if (!masukanKataSandiForm || !masukanKataSandiForm.value.trim()) {
      if (kejadian) kejadian.preventDefault();
      alert("Silakan ketikkan kata sandi akun Anda.");
      if (masukanKataSandiForm) masukanKataSandiForm.focus();
      return false;
    }

    return true;
  }

  if (formMasuk) {
    formMasuk.addEventListener("submit", (kejadian) => {
      periksaIsianMasuk(kejadian);
    });
  }

  if (tombolKirim && tombolKirim.tagName.toLowerCase() === "a") {
    tombolKirim.addEventListener("click", (kejadian) => {
      periksaIsianMasuk(kejadian);
    });
  }
});
