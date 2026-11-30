document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".order-filter-btn");
  const rows = document.querySelectorAll(".table tbody tr");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((filterButton) => filterButton.classList.remove("active"));
      button.classList.add("active");

      const filterStatus = button.getAttribute("data-status");
      rows.forEach((row) => {
        const status = row.querySelector(".status");
        if (!status) return;
        const statusText = status.textContent.trim().toLowerCase();

        const statusMap = { semua: "all", dibuat: "new", diproses: "ready", dikirim: "sent", selesai: "done" };
        if (filterStatus === "semua" || statusText === statusMap[filterStatus]) {
          row.style.display = "";
        } else {
          row.style.display = "none";
        }
      });
    });
  });

  const checkAll = document.getElementById("checkAll");
  const rowChecks = document.querySelectorAll(".row-check");

  if (checkAll) {
    checkAll.addEventListener("change", () => {
      rowChecks.forEach((box) => {
        box.checked = checkAll.checked;
      });
    });
  }

  const searchInput = document.querySelector(".search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      const searchWord = event.target.value.toLowerCase();
      rows.forEach((row) => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchWord) ? "" : "none";
      });
    });
  }
});
