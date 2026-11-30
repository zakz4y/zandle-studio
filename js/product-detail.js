if (typeof cartData === "undefined") {
  var cartData = [];
}

document.addEventListener("DOMContentLoaded", function () {
  const galleryDots = document.querySelectorAll(".gallery-dot");
  const mainProductImage = document.getElementById("mainProductImg");
  const arrowPrev = document.querySelector(".gallery-button:first-child");
  const arrowNext = document.querySelector(".gallery-button:last-child");

  const images = [];
  if (mainProductImage) {
    const currentSrc = mainProductImage.getAttribute("src") || "";
    images.push(currentSrc);

    if (currentSrc.includes("white")) {
      images.push("assets/images/katalog-candle1.png");
      images.push("assets/images/katalog-candle4.png");
    } else if (currentSrc.includes("green")) {
      images.push("assets/images/katalog-candle2.png");
      images.push("assets/images/katalog-candle4.png");
    } else if (currentSrc.includes("yellow")) {
      images.push("assets/images/katalog-candle3.png");
      images.push("assets/images/katalog-candle5.png");
    } else {
      images.push("assets/images/katalog-candle4.png");
      images.push("assets/images/katalog-candle5.png");
    }
  }

  let currentIndex = 0;

  function showActiveImage(position) {
    if (!mainProductImage || images.length === 0) return;
    if (position < 0) {
      currentIndex = images.length - 1;
    } else if (position >= images.length) {
      currentIndex = 0;
    } else {
      currentIndex = position;
    }

    mainProductImage.style.opacity = "0.4";
    setTimeout(function () {
      mainProductImage.src = images[currentIndex];
      mainProductImage.style.opacity = "1";
    }, 120);

    galleryDots.forEach(function (dot, index) {
      if (index === currentIndex) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }
    });
  }

  galleryDots.forEach(function (dot, index) {
    dot.addEventListener("click", function () {
      showActiveImage(index);
    });
  });

  if (arrowPrev) {
    arrowPrev.addEventListener("click", function () {
      showActiveImage(currentIndex - 1);
    });
  }

  if (arrowNext) {
    arrowNext.addEventListener("click", function () {
      showActiveImage(currentIndex + 1);
    });
  }

  const btnDetailCart = document.querySelector(".add-cart-button");
  if (btnDetailCart) {
    btnDetailCart.addEventListener("click", function () {
      let titleElement = document.querySelector(".product-detail-title");
      let priceElement = document.querySelector(".product-detail-price");

      const title = titleElement ? titleElement.textContent.trim() : "Lilin Aromaterapi";
      const priceText = priceElement ? priceElement.textContent.trim() : "Rp 45.000";
      const price = parseInt(priceText.replace(/[^0-9]/g, ""), 10) || 45000;
      const imgSrc = mainProductImage ? mainProductImage.getAttribute("src") : "assets/images/katalog-candle1.png";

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
          desc: "Natural Soy Candle \u2022 Pure Essential Oil",
          price: price,
          qty: 1,
          img: imgSrc,
          selected: true
        });
      }

      if (typeof updateCartBadge === "function") {
        updateCartBadge();
      }

      alert("Produk berhasil ditambahkan ke keranjang!");
    });
  }

  const btnDetailBuy = document.querySelector(".buy-button");
  if (btnDetailBuy) {
    btnDetailBuy.addEventListener("click", function () {
      let titleElement = document.querySelector(".product-detail-title");
      let priceElement = document.querySelector(".product-detail-price");

      const title = titleElement ? titleElement.textContent.trim() : "Lilin Aromaterapi";
      const priceText = priceElement ? priceElement.textContent.trim() : "Rp 45.000";
      const price = parseInt(priceText.replace(/[^0-9]/g, ""), 10) || 45000;
      const imgSrc = mainProductImage ? mainProductImage.getAttribute("src") : "assets/images/katalog-candle1.png";

      window.directCheckout = {
        id: Date.now(),
        title: title,
        desc: "Natural Soy Candle \u2022 Pure Essential Oil",
        price: price,
        qty: 1,
        img: imgSrc,
        selected: true
      };
    });
  }

  const relatedCartButtons = document.querySelectorAll(".related-products .small-cart-button");
  relatedCartButtons.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      const card = btn.closest(".product-card");
      if (!card) return;

      let titleElement = card.querySelector(".product-title");
      let priceElement = card.querySelector(".product-price");
      let imgEl = card.querySelector(".product-thumb img");
      let tagEls = card.querySelectorAll(".product-label");

      const title = titleElement ? titleElement.textContent.trim() : "Lilin Aromaterapi";
      const priceText = priceElement ? priceElement.textContent.trim() : "Rp 45.000";
      const price = parseInt(priceText.replace(/[^0-9]/g, ""), 10) || 45000;
      const img = imgEl ? imgEl.getAttribute("src") : "assets/images/katalog-candle1.png";

      let tags = "";
      tagEls.forEach(function (t, i) {
        if (i > 0) tags += " \u2022 ";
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

      window.location.href = "keranjang.html";
    });
  });
});
