const DAFTAR_PRODUK_ZANDLE = [
  {
    name: "Calm Lavender",
    category: "Floral",
    price: 45000,
    priceFormatted: "Rp 45.000",
    url: "product01.html",
    img: "assets/images/katalog-candle1.png",
    desc: "Aroma menenangkan lavender alami"
  },
  {
    name: "Citrus Garden",
    category: "Citrus & Fresh",
    price: 75000,
    priceFormatted: "Rp 75.000",
    url: "product02.html",
    img: "assets/images/katalog-candle2.png",
    desc: "Kesegaran jeruk & lemon menyegarkan"
  },
  {
    name: "Warm Vanilla Coffee",
    category: "Warm & Spicy",
    price: 120000,
    priceFormatted: "Rp 120.000",
    url: "product03.html",
    img: "assets/images/katalog-candle3.png",
    desc: "Perpaduan vanilla manis dan kopi hangat"
  },
  {
    name: "Lavender Bliss",
    category: "Floral",
    price: 65000,
    priceFormatted: "Rp 65.000",
    url: "product01.html",
    img: "assets/images/katalog-candle1.png",
    desc: "Aromaterapi lavender murni premium"
  },
  {
    name: "Lemon Grass Calm",
    category: "Citrus & Fresh",
    price: 70000,
    priceFormatted: "Rp 70.000",
    url: "product02.html",
    img: "assets/images/katalog-candle2.png",
    desc: "Serai wangi pereda penat harian"
  },
  {
    name: "Cinnamon Warmth",
    category: "Warm & Spicy",
    price: 65000,
    priceFormatted: "Rp 65.000",
    url: "product03.html",
    img: "assets/images/katalog-candle3.png",
    desc: "Aroma kayu manis lembut menentramkan"
  },
  {
    name: "Amber Honey Glow",
    category: "Citrus & Fresh",
    price: 80000,
    priceFormatted: "Rp 80.000",
    url: "product02.html",
    img: "assets/images/katalog-candle4.png",
    desc: "Hangat manis madu dan aroma sitrun"
  },
  {
    name: "Midnight Bloom",
    category: "Floral",
    price: 85000,
    priceFormatted: "Rp 85.000",
    url: "product01.html",
    img: "assets/images/katalog-candle5.png",
    desc: "Bunga malam eksotis penuh keanggunan"
  }
];

function perbaruiTandaJumlahKeranjang() {
  const badge = document.getElementById("navCartCount");
  if (!badge) return;
  badge.textContent = "0";
}

document.addEventListener("DOMContentLoaded", () => {
  const profileToggle = document.getElementById("profileToggle");
  const menuProfil = document.getElementById("profileDropdownMenu");
  const profileBadge = document.querySelector(".label-pengguna");

  if (menuProfil) {
    if (profileBadge && profileToggle) {
      profileBadge.addEventListener("click", (e) => {
        e.stopPropagation();
      });
    }

    document.addEventListener("click", (e) => {
      if (profileToggle && !e.target.closest(".pembungkus-menu-pengguna")) {
        profileToggle.checked = false;
        menuProfil.classList.remove("show");
      }
    });
  }

  const tombolMenuPonsel = document.getElementById("mobileMenuBtn");
  const navigasiTengah = document.getElementById("navCenter");

  if (tombolMenuPonsel && navigasiTengah) {
    tombolMenuPonsel.addEventListener("click", () => {
      navigasiTengah.classList.toggle("open");
    });
  }

  const tombolCari = document.getElementById("searchBtn");
  const jendelaPencarian = document.getElementById("searchModal");
  const tombolTutupPencarian = document.getElementById("searchClose");
  const masukanPencarian = document.getElementById("searchInput");
  const hasilPencarian = document.getElementById("searchResults");

  function tampilkanHasilPencarian(kataPencarian) {
    if (!hasilPencarian) return;

    const term = (kataPencarian || "").trim().toLowerCase();
    let matches = DAFTAR_PRODUK_ZANDLE;

    if (term.length > 0) {
      matches = DAFTAR_PRODUK_ZANDLE.filter((prod) => {
        return (
          prod.name.toLowerCase().includes(term) ||
          prod.category.toLowerCase().includes(term) ||
          prod.desc.toLowerCase().includes(term)
        );
      });
    }

    if (matches.length === 0) {
      hasilPencarian.innerHTML = `
        <div style="padding: 24px; text-align: center; color: var(--text-muted); font-size: 14px;">
          Tidak ada produk yang cocok dengan "<strong>${escapeHtml(query)}</strong>"
        </div>
      `;
      return;
    }

    hasilPencarian.innerHTML = matches
      .map(
        (prod) => `
        <a href="${prod.url}" class="search-result-item">
          <div class="search-result-thumb">
            <img src="${prod.img}" alt="${escapeHtml(prod.name)}">
          </div>
          <div class="search-result-meta">
            <h5>${escapeHtml(prod.name)}</h5>
            <p>${escapeHtml(prod.category)} • ${escapeHtml(prod.desc)}</p>
          </div>
          <span class="search-result-price">${prod.priceFormatted}</span>
        </a>
      `
      )
      .join("");
  }

  function amankanTeksHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function openSearchModal() {
    if (!searchModal) return;
    searchModal.classList.add("open");
    if (searchInput) {
      searchInput.value = "";
      renderSearchResults("");
      setTimeout(() => searchInput.focus(), 80);
    }
  }

  function closeSearchModal() {
    if (!searchModal) return;
    searchModal.classList.remove("open");
  }

  if (searchBtn && searchModal) {
    searchBtn.addEventListener("click", (e) => {
      e.preventDefault();
      openSearchModal();
    });
  }

  if (searchClose) {
    searchClose.addEventListener("click", () => {
      closeSearchModal();
    });
  }

  if (searchModal) {
    searchModal.addEventListener("click", (e) => {
      if (e.target === searchModal) {
        closeSearchModal();
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      renderSearchResults(e.target.value);
    });

    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeSearchModal();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && searchModal && searchModal.classList.contains("open")) {
      closeSearchModal();
    }
  });

  updateNavCartBadge();

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const mainContent = document.querySelector("main") ||
    document.querySelector(".hero-section") ||
    document.querySelector(".about-hero") ||
    document.querySelector(".tata-letak-kustom") ||
    document.querySelector(".tata-letak-katalog") ||
    document.querySelector(".tata-letak-keranjang") ||
    document.querySelector(".tata-letak-pembayaran") ||
    document.querySelector(".tata-letak-akun") ||
    document.querySelector(".auth-card") ||
    document.querySelector(".kepala-katalog");
  if (mainContent) {
    mainContent.classList.add("page-enter-reveal");
  }

  const revealTargets = document.querySelectorAll(
    "section, .product-card, .katalog-card, .feature-box, .review-card, .about-photo-card, .value-card, .kartu-langkah-kustom, .kolom-pratinjau-kustom, .cart-item-row, .tabel-pesanan, .kartu-pembayaran, .kartu-bagian-profil, .bilah-atas-katalog, .kartu-ringkasan-keranjang, .banner-box"
  );

  if ("IntersectionObserver" in window && revealTargets.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealTargets.forEach((el, index) => {
      el.classList.add("scroll-reveal");
      if (index < 3 && window.scrollY < 100) {
        el.classList.add("revealed");
      } else {
        revealObserver.observe(el);
      }
    });
  }
});
