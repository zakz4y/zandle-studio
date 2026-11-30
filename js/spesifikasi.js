document.addEventListener("DOMContentLoaded", () => {
  const toast = document.getElementById("toast");
  const toastMsg = document.getElementById("toastMsg");

  function tampilkanPemberitahuanSingkat(msg) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => {
      toast.classList.remove("show");
    }, 2500);
  }

  const actionBtns = document.querySelectorAll(".spec-action-btn");
  actionBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tampilkanPemberitahuanSingkat("Spesifikasi produk berhasil disalin!");
    });
  });
});
