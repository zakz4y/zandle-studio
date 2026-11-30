document.addEventListener("DOMContentLoaded", () => {
  const printBtn = document.getElementById("printBtn");
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }

  const statusBtn = document.getElementById("statusBtn");
  if (statusBtn) {
    statusBtn.addEventListener("click", function() {
      const nextStatus = "Ready";
      alert("Order #1023 status: " + nextStatus + ".");
    });
  }
});
