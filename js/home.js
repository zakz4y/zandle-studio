if (typeof zandle_cart === "undefined") {
  var zandle_cart = [];
}

document.addEventListener("DOMContentLoaded", function () {

  const formBerita = document.querySelector(".newsletter-form");
  if (formBerita) {
    formBerita.addEventListener("submit", function (e) {
      e.preventDefault();
      const input = formBerita.querySelector(".newsletter-input");
      if (input && input.value) {
        alert("Terima kasih sudah berlangganan newsletter Zandle Studio!");
        input.value = "";
      }
    });
  }

  const daftarTombolKeranjang = document.querySelectorAll(".btn-cart-sm");
  daftarTombolKeranjang.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const card = btn.closest(".product-card");
      if (!card) return;

      let titleEl = card.querySelector(".product-title");
      let priceEl = card.querySelector(".product-price");
      let imgEl = card.querySelector(".product-thumb img");
      let tagEls = card.querySelectorAll(".tag-pill");

      const title = titleEl ? titleEl.textContent.trim() : "Lilin Aromaterapi";
      const priceText = priceEl ? priceEl.textContent.trim() : "Rp 25.000";
      const price = parseInt(priceText.replace(/[^0-9]/g, ""), 10) || 25000;
      const img = imgEl ? imgEl.getAttribute("src") : "assets/images/katalog-candle1.png";

      let tags = "";
      tagEls.forEach(function (t, i) {
        if (i > 0) tags += " • ";
        tags += t.textContent.trim();
      });

      let found = false;
      for (let i = 0; i < zandle_cart.length; i++) {
        if (zandle_cart[i].title === title) {
          zandle_cart[i].qty += 1;
          found = true;
          break;
        }
      }

      if (!found) {
        zandle_cart.push({
          id: Date.now(),
          title: title,
          desc: tags || "Signature Soy Candle",
          price: price,
          qty: 1,
          img: img,
          selected: true
        });
      }

      if (typeof perbaruiTandaJumlahKeranjang === "function") {
        perbaruiTandaJumlahKeranjang();
      }
    });
  });
});
