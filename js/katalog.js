document.addEventListener("DOMContentLoaded", () => {
  const daftarPilihanKategori = document.querySelectorAll('input[name="kat"]');
  const daftarPilihanUkuran = document.querySelectorAll('input[name="f-size"]');
  const daftarPilihanWarna = document.querySelectorAll('input[name="f-color"]');
  const sortSelect = document.querySelector(".urutan-produk-katalog");
  const daftarKartuKatalog = document.querySelectorAll(".kisi-produk-katalog .tautan-kartu-katalog");
  const jumlahKatalog = document.querySelector(".jumlah-produk-katalog");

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

  function terapkanPenyaring() {
    let selectedCat = "Semua";
    daftarPilihanKategori.forEach((radio) => {
      if (radio.checked) {
        const span = radio.parentElement.querySelector("span");
        if (span) selectedCat = span.textContent.trim();
      }
    });

    let visibleCount = 0;
    daftarKartuKatalog.forEach((card) => {
      const title = (card.querySelector(".judul-kartu-katalog")?.textContent || "").toLowerCase();
      let match = true;

      if (selectedCat !== "Semua") {
        if (selectedCat.includes("Floral") && !title.includes("lavender")) {
          match = false;
        } else if (selectedCat.includes("Citrus") && !title.includes("citrus") && !title.includes("lemon")) {
          match = false;
        } else if (selectedCat.includes("Warm") && !title.includes("vanilla") && !title.includes("cinnamon") && !title.includes("coffee")) {
          match = false;
        } else if (selectedCat.includes("Woody") && !title.includes("warmth") && !title.includes("cinnamon")) {
          match = false;
        }
      }

      if (match) {
        card.style.display = "";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    if (jumlahKatalog) {
      jumlahKatalog.textContent = `Menampilkan ${visibleCount} dari ${catalogCards.length} lilin`;
    }
  }

  daftarPilihanKategori.forEach((radio) => {
    radio.addEventListener("change", terapkanPenyaring);
  });

  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      const grid = document.querySelector(".kisi-produk-katalog");
      if (!grid) return;
      const cardsArr = Array.from(daftarKartuKatalog);

      if (sortSelect.value.includes("Rendah ke Tinggi")) {
        cardsArr.sort((a, b) => ambilHarga(a) - ambilHarga(b));
      } else if (sortSelect.value.includes("Tinggi ke Rendah")) {
        cardsArr.sort((a, b) => ambilHarga(b) - ambilHarga(a));
      }

      cardsArr.forEach((c) => grid.appendChild(c));
    });
  }

  function ambilHarga(cardEl) {
    const priceText = cardEl.querySelector(".harga-kartu-katalog")?.textContent || "0";
    return parseInt(priceText.replace(/[^0-9]/g, ""), 10) || 0;
  }
});
