if (typeof zandle_cart === "undefined") {
  var zandle_cart = [];
}

document.addEventListener("DOMContentLoaded", function () {

  const daftarPilihanAroma = document.querySelectorAll(".pilihan-aroma");
  const valAromaText = document.getElementById("valAroma");
  const valColorText = document.getElementById("valColor");
  const valSizeText = document.getElementById("valSize");
  const candlePreviewMeta = document.getElementById("candlePreviewMeta");
  const candlePreviewImg = document.getElementById("candlePreviewImg");
  const teksHargaTotal = document.getElementById("totalPriceText");
  const masukanLabel = document.getElementById("labelInput");
  const labelPratinjau = document.getElementById("candlePreviewLabel");
  const tombolKurangiJumlah = document.getElementById("btnQtyMinus");
  const tombolTambahJumlah = document.getElementById("btnQtyPlus");
  const nilaiJumlah = document.getElementById("qtyVal");

  let selectedCandleImg = "assets/images/katalog-candle2.png";
  let basePrice = 75000;

  const colorImgMap = [
    { name: "sage green", img: "assets/images/katalog-candle2.png" },
    { name: "cream natural", img: "assets/images/katalog-candle1.png" },
    { name: "ochre yellow", img: "assets/images/katalog-candle3.png" },
    { name: "terracotta warm", img: "assets/images/katalog-candle4.png" },
    { name: "deep indigo", img: "assets/images/katalog-candle5.png" }
  ];

  function updateMeta() {
    if (!candlePreviewMeta) return;
    const aroma = valAromaText ? valAromaText.textContent.trim() : "Lavender Bliss";
    const color = valColorText ? valColorText.textContent.trim() : "Sage Green";
    const sizeRaw = valSizeText ? valSizeText.textContent.trim() : "200ml";
    const size = sizeRaw.split(" ")[0] || "200ml";
    candlePreviewMeta.textContent = "Pratinjau Lilin " + size + " \u2022 " + color + " \u2022 " + aroma;
  }

  function updateTotalCustomPrice() {
    const qty = parseInt(nilaiJumlah ? nilaiJumlah.textContent : "1", 10) || 1;
    const total = basePrice * qty;
    if (teksHargaTotal) {
      let str = total.toString();
      let hasil = "";
      let count = 0;
      for (let i = str.length - 1; i >= 0; i--) {
        hasil = str[i] + hasil;
        count++;
        if (count % 3 === 0 && i !== 0) {
          hasil = "." + hasil;
        }
      }
      teksHargaTotal.textContent = "Rp " + hasil;
    }
  }

  daftarPilihanAroma.forEach(function (option) {
    option.addEventListener("click", function () {
      daftarPilihanAroma.forEach(function (el) { el.classList.remove("active"); });
      option.classList.add("active");
      const name = option.querySelector(".nama-aroma");
      if (name && valAromaText) valAromaText.textContent = name.textContent;
      updateMeta();
    });
  });

  const daftarTitikWarnaLilin = document.querySelectorAll(".titik-warna-lilin");
  daftarTitikWarnaLilin.forEach(function (dot) {
    dot.addEventListener("click", function () {
      daftarTitikWarnaLilin.forEach(function (el) { el.classList.remove("active"); });
      dot.classList.add("active");
      const colorName = dot.getAttribute("title") || dot.dataset.name || "";
      if (colorName && valColorText) valColorText.textContent = colorName;

      let matchedImg = dot.dataset.img || "";
      if (!matchedImg) {
        for (let i = 0; i < colorImgMap.length; i++) {
          if (colorImgMap[i].name === colorName.toLowerCase()) {
            matchedImg = colorImgMap[i].img;
            break;
          }
        }
      }
      if (!matchedImg) matchedImg = "assets/images/katalog-candle2.png";
      selectedCandleImg = matchedImg;

      if (candlePreviewImg) {
        candlePreviewImg.style.opacity = "0.4";
        candlePreviewImg.style.transform = "scale(0.96)";
        setTimeout(function () {
          candlePreviewImg.src = matchedImg;
          candlePreviewImg.style.opacity = "1";
          candlePreviewImg.style.transform = "scale(1)";
        }, 150);
      }
      updateMeta();
    });
  });

  const daftarKartuUkuran = document.querySelectorAll(".kartu-pilihan-ukuran");
  daftarKartuUkuran.forEach(function (card) {
    card.addEventListener("click", function () {
      daftarKartuUkuran.forEach(function (el) { el.classList.remove("active"); });
      card.classList.add("active");
      if (valSizeText) valSizeText.textContent = card.textContent.trim();

      const cardText = card.textContent;
      if (cardText.includes("100ml")) {
        basePrice = 45000;
      } else if (cardText.includes("150ml")) {
        basePrice = 60000;
      } else if (cardText.includes("200ml")) {
        basePrice = 75000;
      }

      updateTotalCustomPrice();
      updateMeta();
    });
  });

  if (masukanLabel && labelPratinjau) {
    masukanLabel.addEventListener("input", function (e) {
      const val = e.target.value.trim();
      labelPratinjau.textContent = val || "Zandle Studio";
    });
  }

  if (tombolKurangiJumlah && tombolTambahJumlah && nilaiJumlah) {
    tombolKurangiJumlah.addEventListener("click", function () {
      let count = parseInt(nilaiJumlah.textContent, 10) || 1;
      if (count > 1) {
        nilaiJumlah.textContent = count - 1;
        updateTotalCustomPrice();
      }
    });

    tombolTambahJumlah.addEventListener("click", function () {
      let count = parseInt(nilaiJumlah.textContent, 10) || 1;
      nilaiJumlah.textContent = count + 1;
      updateTotalCustomPrice();
    });
  }

  let btnAddToCartCustom = document.getElementById("btnAddToCart");
  if (!btnAddToCartCustom) {
    btnAddToCartCustom = document.querySelector(".btn-custom-cart");
  }

  if (btnAddToCartCustom) {
    btnAddToCartCustom.addEventListener("click", function () {
      const aroma = valAromaText ? valAromaText.textContent.trim() : "Lavender";
      const color = valColorText ? valColorText.textContent.trim() : "Sage Green";
      const size = valSizeText ? valSizeText.textContent.trim() : "200ml";
      const label = masukanLabel ? masukanLabel.value.trim() : "Zandle Studio";
      const qty = parseInt(nilaiJumlah ? nilaiJumlah.textContent : "1", 10) || 1;

      zandle_cart.push({
        id: Date.now(),
        title: "Lilin Custom \u2014 " + color,
        desc: "Aroma: " + aroma + " \u2022 " + size + " \u2022 Label: \"" + (label || "Zandle Studio") + "\"",
        price: basePrice,
        qty: qty,
        img: selectedCandleImg,
        selected: true
      });

      if (typeof perbaruiTandaJumlahKeranjang === "function") {
        perbaruiTandaJumlahKeranjang();
      }

      alert("Produk berhasil ditambahkan ke keranjang!");
    });
  }
});
