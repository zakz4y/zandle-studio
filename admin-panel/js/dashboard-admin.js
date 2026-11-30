document.addEventListener("DOMContentLoaded", () => {
  const bars = document.querySelectorAll(".batang-grafik");
  bars.forEach((bar) => {
    bar.addEventListener("mouseenter", () => {
      const height = bar.style.height;
      bar.setAttribute("title", `Aktivitas: ${height}`);
    });
  });

  const masukanPencarian = document.querySelector(".masukan-pencarian-admin");
  if (masukanPencarian) {
    masukanPencarian.addEventListener("input", (e) => {
      const term = e.target.value.toLowerCase();
      const orderRows = document.querySelectorAll(".baris-pesanan-terbaru");
      orderRows.forEach((row) => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(term) ? "flex" : "none";
      });
    });
  }
});
