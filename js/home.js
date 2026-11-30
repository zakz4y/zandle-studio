if (typeof cartData === "undefined") {
  var cartData = [];
}

document.addEventListener("DOMContentLoaded", function () {

  const newsletterForm = document.querySelector(".form-berita");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const newsletterInput = newsletterForm.querySelector(".newsletter-input");
      if (newsletterInput && newsletterInput.value) {
        alert("Terima kasih sudah berlangganan newsletter Zandle Studio!");
        newsletterInput.value = "";
      }
    });
  }

  const cartButtons = document.querySelectorAll(".small-cart-button");
  cartButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const card = btn.closest(".product-card");
      if (!card) return;

      let titleElement = card.querySelector(".product-title");
      let priceElement = card.querySelector(".product-price");
      let imageElement = card.querySelector(".product-thumb img");
      let tagElements = card.querySelectorAll(".product-label");

      const title = titleElement ? titleElement.textContent.trim() : "Lilin Aromaterapi";
      const priceText = priceElement ? priceElement.textContent.trim() : "Rp 25.000";
      const price = parseInt(priceText.replace(/[^0-9]/g, ""), 10) || 25000;
      const img = imageElement ? imageElement.getAttribute("src") : "assets/images/katalog-candle1.png";

      let tags = "";
      tagElements.forEach(function (t, i) {
        if (i > 0) tags += " • ";
        tags += t.textContent.trim();
      });

      let found = false;
      for (let i = 0; i < cartData.length; i++) {
        if (cartData[i].title === title) {
          cartData[i].qty += 1;
          found = true;
          break;
        }
      }

      if (!found) {
        cartData.push({
          id: Date.now(),
          title: title,
          desc: tags || "Signature Soy Candle",
          price: price,
          qty: 1,
          img: img,
          selected: true
        });
      }

      if (typeof updateCartBadge === "function") {
        updateCartBadge();
      }
    });
  });
});
