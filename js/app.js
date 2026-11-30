document.addEventListener("DOMContentLoaded", () => {

  const profileToggle = document.getElementById("profileToggle");
  const profileMenu = document.getElementById("profileDropdownMenu");

  if (profileToggle && profileMenu) {
    profileToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      profileMenu.classList.toggle("show");
    });

    document.addEventListener("click", () => {
      profileMenu.classList.remove("show");
    });
  }

  const mobileMenuButton = document.getElementById("mobileMenuBtn");
  const mainNav = document.getElementById("mainNav");

  if (mobileMenuButton && mainNav) {
    mobileMenuButton.addEventListener("click", () => {
      mainNav.classList.toggle("open");
    });
  }

  const scentOptions = document.querySelectorAll(".aroma-option");
  const valAromaText = document.getElementById("valAroma");

  scentOptions.forEach((option) => {
    option.addEventListener("click", () => {
      scentOptions.forEach((el) => el.classList.remove("active"));
      option.classList.add("active");
      const name = option.querySelector(".aroma-name");
      if (name && valAromaText) valAromaText.textContent = name.textContent;
    });
  });

  const candleColorDots = document.querySelectorAll(".candle-color-dot");
  const valColorText = document.getElementById("valColor");
  const candlePreview = document.getElementById("candlePreviewMeta");

  candleColorDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      candleColorDots.forEach((el) => el.classList.remove("active"));
      dot.classList.add("active");
      const colorName = dot.getAttribute("title") || dot.dataset.name;
      const colorHex = dot.style.backgroundColor || dot.dataset.hex;
      if (colorName && valColorText) valColorText.textContent = colorName;
      if (colorHex && candlePreview) candlePreview.style.backgroundColor = colorHex;
    });
  });

  const sizeCards = document.querySelectorAll(".size-option-card");
  const valSizeText = document.getElementById("valSize");
  const totalPriceText = document.getElementById("totalPriceText");

  sizeCards.forEach((card) => {
    card.addEventListener("click", () => {
      sizeCards.forEach((el) => el.classList.remove("active"));
      card.classList.add("active");
      if (valSizeText) valSizeText.textContent = card.textContent.trim();
      
      if (card.textContent.includes("100ml") && totalPriceText) totalPriceText.textContent = "Rp 45.000";
      if (card.textContent.includes("150ml") && totalPriceText) totalPriceText.textContent = "Rp 60.000";
      if (card.textContent.includes("200ml") && totalPriceText) totalPriceText.textContent = "Rp 75.000";
    });
  });

  const labelInput = document.getElementById("labelInput");
  const previewLabel = document.getElementById("candlePreviewLabel");

  if (labelInput && previewLabel) {
    labelInput.addEventListener("input", (e) => {
      previewLabel.textContent = e.target.value.trim() || "Zandle Studio";
    });
  }

  const minusButton = document.getElementById("btnQtyMinus");
  const plusButton = document.getElementById("btnQtyPlus");
  const quantityValue = document.getElementById("qtyVal");

  if (minusButton && plusButton && quantityValue) {
    minusButton.addEventListener("click", () => {
      let count = parseInt(quantityValue.textContent, 10) || 1;
      if (count > 1) quantityValue.textContent = count - 1;
    });

    plusButton.addEventListener("click", () => {
      let count = parseInt(quantityValue.textContent, 10) || 1;
      quantityValue.textContent = count + 1;
    });
  }

  const catalogSizeBtns = document.querySelectorAll(".size-button");
  catalogSizeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      catalogSizeBtns.forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  const catalogColorDots = document.querySelectorAll(".color-options-row .color-dot");
  catalogColorDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      catalogColorDots.forEach((el) => el.classList.remove("active"));
      dot.classList.add("active");
    });
  });

  const galleryDots = document.querySelectorAll(".gallery-dot");
  const mainProductImage = document.getElementById("mainProductImg");

  galleryDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      galleryDots.forEach((el) => el.classList.remove("active"));
      dot.classList.add("active");
    });
  });

});
