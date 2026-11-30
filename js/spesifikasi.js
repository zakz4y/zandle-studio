document.addEventListener("DOMContentLoaded", () => {
  const actionButtons = document.querySelectorAll(".spec-action-btn");
  actionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const specification = button.closest("tr");
      if (!specification) return;
      const text = Array.from(specification.cells, (cell) => cell.textContent.trim()).join(": ");
      navigator.clipboard.writeText(text);
    });
  });
});
