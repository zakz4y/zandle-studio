document.addEventListener("DOMContentLoaded", () => {
  const tombolCetak = document.getElementById("printInvoiceBtn");
  if (tombolCetak) {
    tombolCetak.addEventListener("click", () => {
      window.print();
    });
  }

  const tombolUbahStatus = document.getElementById("changeStatusBtn");
  if (tombolUbahStatus) {
    tombolUbahStatus.addEventListener("click", function() {
      const statuses = ["Diproses", "Dikirim", "Selesai"];
      const statusBerikutnya = statuses[Math.floor(Math.random() * statuses.length)];
      alert("Status pesanan #1023 telah diubah menjadi: " + statusBerikutnya + ". Notifikasi otomatis telah dikirim ke pelanggan.");
    });
  }
});
