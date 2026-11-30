if (typeof zandle_cart === "undefined") {
  var zandle_cart = [];
}

document.addEventListener("DOMContentLoaded", function () {

  const aromaOptions = document.querySelectorAll(".aroma-option");
  const valAromaText = document.getElementById("valAroma");
  const valColorText = document.getElementById("valColor");
  const valSizeText = document.getElementById("valSize");
  const candlePreviewMeta = document.getElementById("candlePreviewMeta");
  const candlePreviewImg = document.getElementById("candlePreviewImg");
  const totalPriceText = document.getElementById("totalPriceText");
  const labelInput = document.getElementById("labelInput");
  const previewLabel = document.getElementById("candlePreviewLabel");
  const qtyMinus = document.getElementById("btnQtyMinus");
  const qtyPlus = document.getElementById("btnQtyPlus");
  const qtyVal = document.getElementById("qtyVal");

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
    const qty = parseInt(qtyVal ? qtyVal.textContent : "1", 10) || 1;
    const total = basePrice * qty;
    if (totalPriceText) {
      let str = total.toString();
      let result = "";
      let count = 0;
      for (let i = str.length - 1; i >= 0; i--) {
        result = str[i] + result;
        count++;
        if (count % 3 === 0 && i !== 0) {
          result = "." + result;
        }
      }
      totalPriceText.textContent = "Rp " + result;
    }
  }

  aromaOptions.forEach(function (option) {
    option.addEventListener("click", function () {
      aromaOptions.forEach(function (el) { el.classList.remove("active"); });
      option.classList.add("active");
      const name = option.querySelector(".aroma-name");
      if (name && valAromaText) valAromaText.textContent = name.textContent;
      updateMeta();
    });
  });

  const waxDots = document.querySelectorAll(".wax-dot");
  waxDots.forEach(function (dot) {
    dot.addEventListener("click", function () {
      waxDots.forEach(function (el) { el.classList.remove("active"); });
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

  const sizeCards = document.querySelectorAll(".size-select-card");
  sizeCards.forEach(function (card) {
    card.addEventListener("click", function () {
      sizeCards.forEach(function (el) { el.classList.remove("active"); });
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

  if (labelInput && previewLabel) {
    labelInput.addEventListener("input", function (e) {
      const val = e.target.value.trim();
      previewLabel.textContent = val || "Zandle Studio";
    });
  }

  if (qtyMinus && qtyPlus && qtyVal) {
    qtyMinus.addEventListener("click", function () {
      let count = parseInt(qtyVal.textContent, 10) || 1;
      if (count > 1) {
        qtyVal.textContent = count - 1;
        updateTotalCustomPrice();
      }
    });

    qtyPlus.addEventListener("click", function () {
      let count = parseInt(qtyVal.textContent, 10) || 1;
      qtyVal.textContent = count + 1;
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
      const label = labelInput ? labelInput.value.trim() : "Zandle Studio";
      const qty = parseInt(qtyVal ? qtyVal.textContent : "1", 10) || 1;

      zandle_cart.push({
        id: Date.now(),
        title: "Lilin Custom \u2014 " + color,
        desc: "Aroma: " + aroma + " \u2022 " + size + " \u2022 Label: \"" + (label || "Zandle Studio") + "\"",
        price: basePrice,
        qty: qty,
        img: selectedCandleImg,
        selected: true
      });

      if (typeof updateNavCartBadge === "function") {
        updateNavCartBadge();
      }

      alert("Produk berhasil ditambahkan ke keranjang!");
    });
  }
});
