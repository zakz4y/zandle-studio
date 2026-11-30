document.addEventListener("DOMContentLoaded", () => {
  const bars = document.querySelectorAll(".chart-bar");
  bars.forEach((bar) => {
    bar.addEventListener("mouseenter", () => {
      const height = bar.style.height;
      bar.setAttribute("title", `Aktivitas: ${height}`);
    });
  });

  const searchInput = document.querySelector(".search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      const word = event.target.value.toLowerCase();
      const orderRows = document.querySelectorAll(".recent-order-row");
      orderRows.forEach((row) => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(word) ? "flex" : "none";
      });
    });
  }
});
