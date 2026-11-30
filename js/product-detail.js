if (typeof zandle_cart === "undefined") {
  var zandle_cart = [];
}

document.addEventListener("DOMContentLoaded", function () {
  const galleryDots = document.querySelectorAll(".gallery-dot");
  const gambarProdukUtama = document.getElementById("mainProductImg");
  const arrowPrev = document.querySelector(".gallery-nav-arrow:first-child");
  const arrowNext = document.querySelector(".gallery-nav-arrow:last-child");

  const images = [];
  if (gambarProdukUtama) {
    const currentSrc = gambarProdukUtama.getAttribute("src") || "";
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

  function pilihGambarAktif(urutan) {
    if (!gambarProdukUtama || images.length === 0) return;
    if (urutan < 0) {
      currentIndex = images.length - 1;
    } else if (urutan >= images.length) {
      currentIndex = 0;
    } else {
      currentIndex = urutan;
    }

    gambarProdukUtama.style.opacity = "0.4";
    setTimeout(function () {
      gambarProdukUtama.src = images[currentIndex];
      gambarProdukUtama.style.opacity = "1";
    }, 120);

    galleryDots.forEach(function (dot, idx) {
      if (idx === currentIndex) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }
    });
  }

  galleryDots.forEach(function (dot, urutan) {
    dot.addEventListener("click", function () {
      pilihGambarAktif(urutan);
    });
  });

  if (arrowPrev) {
    arrowPrev.addEventListener("click", function () {
      pilihGambarAktif(currentIndex - 1);
    });
  }

  if (arrowNext) {
    arrowNext.addEventListener("click", function () {
      pilihGambarAktif(currentIndex + 1);
    });
  }

  const btnDetailCart = document.querySelector(".btn-detail-cart");
  if (btnDetailCart) {
    btnDetailCart.addEventListener("click", function () {
      let titleEl = document.querySelector(".product-detail-title");
      let priceEl = document.querySelector(".product-detail-price");

      const title = titleEl ? titleEl.textContent.trim() : "Lilin Aromaterapi";
      const priceText = priceEl ? priceEl.textContent.trim() : "Rp 45.000";
      const price = parseInt(priceText.replace(/[^0-9]/g, ""), 10) || 45000;
      const imgSrc = gambarProdukUtama ? gambarProdukUtama.getAttribute("src") : "assets/images/katalog-candle1.png";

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
          desc: "Natural Soy Candle \u2022 Pure Essential Oil",
          price: price,
          qty: 1,
          img: imgSrc,
          selected: true
        });
      }

      if (typeof perbaruiTandaJumlahKeranjang === "function") {
        perbaruiTandaJumlahKeranjang();
      }

      alert("Produk berhasil ditambahkan ke keranjang!");
    });
  }

  const btnDetailBuy = document.querySelector(".btn-detail-buy");
  if (btnDetailBuy) {
    btnDetailBuy.addEventListener("click", function () {
      let titleEl = document.querySelector(".product-detail-title");
      let priceEl = document.querySelector(".product-detail-price");

      const title = titleEl ? titleEl.textContent.trim() : "Lilin Aromaterapi";
      const priceText = priceEl ? priceEl.textContent.trim() : "Rp 45.000";
      const price = parseInt(priceText.replace(/[^0-9]/g, ""), 10) || 45000;
      const imgSrc = gambarProdukUtama ? gambarProdukUtama.getAttribute("src") : "assets/images/katalog-candle1.png";

      zandle_direct_checkout = {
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

  const daftarTombolKeranjangTerkait = document.querySelectorAll(".related-section .btn-cart-sm");
  daftarTombolKeranjangTerkait.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      const card = btn.closest(".product-card");
      if (!card) return;

      let titleEl = card.querySelector(".product-title");
      let priceEl = card.querySelector(".product-price");
      let imgEl = card.querySelector(".product-thumb img");
      let tagEls = card.querySelectorAll(".tag-pill");

      const title = titleEl ? titleEl.textContent.trim() : "Lilin Aromaterapi";
      const priceText = priceEl ? priceEl.textContent.trim() : "Rp 45.000";
      const price = parseInt(priceText.replace(/[^0-9]/g, ""), 10) || 45000;
      const img = imgEl ? imgEl.getAttribute("src") : "assets/images/katalog-candle1.png";

      let tags = "";
      tagEls.forEach(function (t, i) {
        if (i > 0) tags += " \u2022 ";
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

      window.location.href = "keranjang.html";
    });
  });
});
