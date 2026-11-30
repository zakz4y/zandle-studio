document.addEventListener("DOMContentLoaded", () => {
  const categoryOptions = document.querySelectorAll('input[name="kat"]');
  const sizeOptions = document.querySelectorAll('input[name="f-size"]');
  const colorOptions = document.querySelectorAll('input[name="f-color"]');
  const sortSelect = document.querySelector(".product-sort");
  const catalogCards = document.querySelectorAll(".product-grid .catalog-card-link");
  const catalogCount = document.querySelector(".product-count");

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

  function filterCatalog() {
    let selectedCategory = "Semua";
    categoryOptions.forEach((radio) => {
      if (radio.checked) {
        const span = radio.parentElement.querySelector("span");
        if (span) selectedCategory = span.textContent.trim();
      }
    });

    let visibleCount = 0;
    catalogCards.forEach((card) => {
      const title = (card.querySelector(".catalog-card-title")?.textContent || "").toLowerCase();
      let match = true;

      if (selectedCategory !== "Semua") {
        if (selectedCategory.includes("Floral") && !title.includes("lavender")) {
          match = false;
        } else if (selectedCategory.includes("Citrus") && !title.includes("citrus") && !title.includes("lemon")) {
          match = false;
        } else if (selectedCategory.includes("Warm") && !title.includes("vanilla") && !title.includes("cinnamon") && !title.includes("coffee")) {
          match = false;
        } else if (selectedCategory.includes("Woody") && !title.includes("warmth") && !title.includes("cinnamon")) {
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

    if (catalogCount) {
      catalogCount.textContent = `Menampilkan ${visibleCount} dari ${catalogCards.length} lilin`;
    }
  }

  categoryOptions.forEach((radio) => {
    radio.addEventListener("change", filterCatalog);
  });

  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      const grid = document.querySelector(".product-grid");
      if (!grid) return;
      const cardsArr = Array.from(catalogCards);

      if (sortSelect.value.includes("Rendah ke Tinggi")) {
        cardsArr.sort((a, b) => getPrice(a) - getPrice(b));
      } else if (sortSelect.value.includes("Tinggi ke Rendah")) {
        cardsArr.sort((a, b) => getPrice(b) - getPrice(a));
      }

      cardsArr.forEach((c) => grid.appendChild(c));
    });
  }

  function getPrice(cardEl) {
    const priceText = cardEl.querySelector(".catalog-card-price")?.textContent || "0";
    return parseInt(priceText.replace(/[^0-9]/g, ""), 10) || 0;
  }
});
