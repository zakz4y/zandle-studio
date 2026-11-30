document.addEventListener("DOMContentLoaded", () => {
  const formPendaftaran = document.querySelector(".sisi-form-masuk form");
  const submitBtn = document.querySelector(".btn-auth-submit");

  function periksaPendaftaran(e) {
    const nameInput = document.querySelector('.auth-form-side input[type="text"]');
    const emailInput = document.querySelector('.auth-form-side input[type="email"]');
    const passInput = document.querySelector('.auth-form-side input[type="password"]');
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
