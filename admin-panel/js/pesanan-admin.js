document.addEventListener("DOMContentLoaded", () => {
  const daftarPenyaring = document.querySelectorAll(".tombol-penyaring-pesanan");
  const rows = document.querySelectorAll(".admin-table tbody tr");

  daftarPenyaring.forEach((pill) => {
    pill.addEventListener("click", () => {
      daftarPenyaring.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");

      const statusPenyaring = pill.getAttribute("data-status");
      rows.forEach((row) => {
        const statusBadge = row.querySelector(".label-admin");
        if (!statusBadge) return;
        const statusText = statusBadge.textContent.trim().toLowerCase();

        if (statusPenyaring === "semua" || statusText === statusPenyaring) {
          row.style.display = "";
        } else {
          row.style.display = "none";
        }
      });
    });
  });

  const pilihSemua = document.getElementById("checkAll");
  const daftarKotakCentangBaris = document.querySelectorAll(".kotak-centang-baris");

  if (pilihSemua) {
    pilihSemua.addEventListener("change", () => {
      daftarKotakCentangBaris.forEach((cb) => {
        cb.checked = pilihSemua.checked;
      });
    });
  }

  const masukanPencarian = document.querySelector(".masukan-pencarian-admin");
  if (masukanPencarian) {
    masukanPencarian.addEventListener("input", (e) => {
      const kataPencarian = e.target.value.toLowerCase();
      rows.forEach((row) => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(kataPencarian) ? "" : "none";
      });
    });
  }
});
