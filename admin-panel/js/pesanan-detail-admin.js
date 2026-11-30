document.addEventListener("DOMContentLoaded", () => {
  const printBtn = document.getElementById("printInvoiceBtn");
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }

  const statusBtn = document.getElementById("changeStatusBtn");
  if (statusBtn) {
    statusBtn.addEventListener("click", function() {
      const statuses = ["Diproses", "Dikirim", "Selesai"];
      const nextStatus = statuses[Math.floor(Math.random() * statuses.length)];
      alert("Status pesanan #1023 telah diubah menjadi: " + nextStatus + ". Notifikasi otomatis telah dikirim ke pelanggan.");
    });
  }
});
