document.addEventListener("DOMContentLoaded", () => {
  const formPendaftaran = document.querySelector(".sisi-form-masuk form");
  const submitBtn = document.querySelector(".btn-auth-submit");

  const tombolTampilKataSandi = document.querySelector(".auth-password-toggle");
  const masukanKataSandi = document.getElementById("registerPassword");

  if (tombolTampilKataSandi && masukanKataSandi) {
    tombolTampilKataSandi.addEventListener("click", () => {
      const sedangKataSandi = masukanKataSandi.type === "password";
      masukanKataSandi.type = sedangKataSandi ? "text" : "password";
      const ikonMataTerbuka = tombolTampilKataSandi.querySelector(".eye-open");
      const ikonMataTertutup = tombolTampilKataSandi.querySelector(".eye-closed");
      if (ikonMataTerbuka && ikonMataTertutup) {
        ikonMataTerbuka.style.display = sedangKataSandi ? "none" : "block";
        ikonMataTertutup.style.display = sedangKataSandi ? "block" : "none";
      }
    });
  }

  function periksaPendaftaran(e) {
    const nameInput = document.querySelector('.sisi-form-masuk input[type="text"]');
    const emailInput = document.querySelector('.sisi-form-masuk input[type="email"]');
    const passInput = document.querySelector('.sisi-form-masuk input[type="password"]');
    const kotakPersetujuan = document.getElementById("terms");

    if (!nameInput || !nameInput.value.trim()) {
      if (e) e.preventDefault();
      alert("Silakan masukkan nama lengkap Anda untuk pendaftaran.");
      if (nameInput) nameInput.focus();
      return false;
    }

    if (!emailInput || !emailInput.value.trim()) {
      if (e) e.preventDefault();
      alert("Silakan masukkan alamat email yang valid.");
      if (emailInput) emailInput.focus();
      return false;
    }

    if (!passInput || passInput.value.length < 8) {
      if (e) e.preventDefault();
      alert("Kata sandi minimal harus terdiri dari 8 karakter.");
      if (passInput) passInput.focus();
      return false;
    }

    if (kotakPersetujuan && !kotakPersetujuan.checked) {
      if (e) e.preventDefault();
      alert("Anda harus menyetujui Syarat & Ketentuan serta Kebijakan Privasi Zandle Studio.");
      kotakPersetujuan.focus();
      return false;
    }

    return true;
  }

  if (formPendaftaran) {
    formPendaftaran.addEventListener("submit", (e) => {
      periksaPendaftaran(e);
    });
  }

  if (submitBtn && submitBtn.tagName.toLowerCase() === "a") {
    submitBtn.addEventListener("click", (e) => {
      periksaPendaftaran(e);
    });
  }
});
