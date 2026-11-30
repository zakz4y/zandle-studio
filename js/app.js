document.addEventListener("DOMContentLoaded", () => {

  const tombolProfil = document.getElementById("profileDropdownBtn");
  const menuProfil = document.getElementById("profileDropdownMenu");

  if (tombolProfil && menuProfil) {
    tombolProfil.addEventListener("click", (e) => {
      e.stopPropagation();
      menuProfil.classList.toggle("show");
    });

    document.addEventListener("click", () => {
      menuProfil.classList.remove("show");
    });
  }

  const tombolMenuPonsel = document.getElementById("mobileMenuBtn");
  const navigasiTengah = document.getElementById("navCenter");

  if (tombolMenuPonsel && navigasiTengah) {
    tombolMenuPonsel.addEventListener("click", () => {
      navigasiTengah.classList.toggle("open");
    });
  }

  const daftarPilihanAroma = document.querySelectorAll(".pilihan-aroma");
  const valAromaText = document.getElementById("valAroma");

  daftarPilihanAroma.forEach((option) => {
    option.addEventListener("click", () => {
      daftarPilihanAroma.forEach((el) => el.classList.remove("active"));
      option.classList.add("active");
      const name = option.querySelector(".nama-aroma");
      if (name && valAromaText) valAromaText.textContent = name.textContent;
    });
  });

  const daftarTitikWarnaLilin = document.querySelectorAll(".titik-warna-lilin");
  const valColorText = document.getElementById("valColor");
  const candlePreview = document.getElementById("candlePreviewBody");

  daftarTitikWarnaLilin.forEach((dot) => {
    dot.addEventListener("click", () => {
      daftarTitikWarnaLilin.forEach((el) => el.classList.remove("active"));
      dot.classList.add("active");
      const colorName = dot.getAttribute("title") || dot.dataset.name;
      const colorHex = dot.style.backgroundColor || dot.dataset.hex;
      if (colorName && valColorText) valColorText.textContent = colorName;
      if (colorHex && candlePreview) candlePreview.style.backgroundColor = colorHex;
    });
  });

  const daftarKartuUkuran = document.querySelectorAll(".kartu-pilihan-ukuran");
  const valSizeText = document.getElementById("valSize");
  const teksHargaTotal = document.getElementById("totalPriceText");

  daftarKartuUkuran.forEach((card) => {
    card.addEventListener("click", () => {
      daftarKartuUkuran.forEach((el) => el.classList.remove("active"));
      card.classList.add("active");
      if (valSizeText) valSizeText.textContent = card.textContent.trim();
      
      if (card.textContent.includes("100ml") && teksHargaTotal) teksHargaTotal.textContent = "Rp 45.000";
      if (card.textContent.includes("150ml") && teksHargaTotal) teksHargaTotal.textContent = "Rp 60.000";
      if (card.textContent.includes("200ml") && teksHargaTotal) teksHargaTotal.textContent = "Rp 75.000";
    });
  });

  const masukanLabel = document.getElementById("labelInput");
  const labelPratinjau = document.getElementById("candlePreviewLabel");

  if (masukanLabel && labelPratinjau) {
    masukanLabel.addEventListener("input", (e) => {
      labelPratinjau.textContent = e.target.value.trim() || "Zandle Studio";
    });
  }

  const tombolKurangiJumlah = document.getElementById("btnQtyMinus");
  const tombolTambahJumlah = document.getElementById("btnQtyPlus");
  const nilaiJumlah = document.getElementById("qtyVal");

  if (tombolKurangiJumlah && tombolTambahJumlah && nilaiJumlah) {
    tombolKurangiJumlah.addEventListener("click", () => {
      let count = parseInt(nilaiJumlah.textContent, 10) || 1;
      if (count > 1) nilaiJumlah.textContent = count - 1;
    });

    tombolTambahJumlah.addEventListener("click", () => {
      let count = parseInt(nilaiJumlah.textContent, 10) || 1;
      nilaiJumlah.textContent = count + 1;
    });
  }

  const catalogSizeBtns = document.querySelectorAll(".tombol-ukuran");
  catalogSizeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      catalogSizeBtns.forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  const catalogColorDots = document.querySelectorAll(".baris-pilihan-warna .titik-warna");
  catalogColorDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      catalogColorDots.forEach((el) => el.classList.remove("active"));
      dot.classList.add("active");
    });
  });

  const galleryDots = document.querySelectorAll(".titik-galeri-produk");
  const gambarProdukUtama = document.getElementById("mainProductImg");

  galleryDots.forEach((dot, urutan) => {
    dot.addEventListener("click", () => {
      galleryDots.forEach((el) => el.classList.remove("active"));
      dot.classList.add("active");
    });
  });

});
