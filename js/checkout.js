function formatRupiah(number) {
  return "Rp " + number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

document.addEventListener("DOMContentLoaded", () => {
  const shippingLabels = document.querySelectorAll(".shipping-option");
  const shippingCostEl = document.getElementById("checkoutShippingCost");
  const checkoutSubtotalEl = document.getElementById("checkoutSubtotal");
  const grandTotalEl = document.getElementById("checkoutGrandTotal");
  const checkoutItemsList = document.getElementById("checkoutItemsList");

  const receiverNameInput = document.getElementById("checkoutReceiverName");
  const receiverPhoneInput = document.getElementById("checkoutReceiverPhone");
  const receiverPostalInput = document.getElementById("checkoutReceiverPostal");
  const receiverAddressInput = document.getElementById("checkoutReceiverAddress");

  const regularShipping = document.getElementById("regularShipping");
  const expressShipping = document.getElementById("expressShipping");
  const regularShippingCost = document.getElementById("regularShippingCost");
  const expressShippingCost = document.getElementById("expressShippingCost");
  const regularShippingNote = document.getElementById("regularShippingNote");
  const expressShippingNote = document.getElementById("expressShippingNote");

  const paymentLabels = document.querySelectorAll(".payment-choice");
  const bcaBox = document.getElementById("bcaDetailBox");
  const mandiriBox = document.getElementById("mandiriDetailBox");

  const adminFee = 1000;
  let baseShippingCost = 22000;
  let targetCityLabel = "Jakarta (DKI Jakarta)";
  let currentShippingCost = 22000;

  let checkoutItems = [
    { title: "Calm Lavender", qty: 2, price: 45000, options: "" },
    { title: "Citrus Garden", qty: 1, price: 75000, options: "" }
  ];

  if (receiverNameInput) receiverNameInput.value = "Zacky Achmad";
  if (receiverPhoneInput) receiverPhoneInput.value = "081234567890";
  if (receiverPostalInput) receiverPostalInput.value = "65141";
  if (receiverAddressInput) receiverAddressInput.value = "Jl. Terusan Ijen No. 12";

  const expressCost = baseShippingCost + 10000;

  if (regularShippingCost) regularShippingCost.textContent = formatRupiah(baseShippingCost);
  if (expressShippingCost) expressShippingCost.textContent = formatRupiah(expressCost);
  if (regularShippingNote) regularShippingNote.textContent = `Tujuan: ${targetCityLabel} • Estimasi 2 - 3 hari kerja`;
  if (expressShippingNote) expressShippingNote.textContent = `Tujuan: ${targetCityLabel} • Estimasi 1 hari kerja`;

  if (regularShipping) {
    regularShipping.dataset.cost = baseShippingCost;
    const r = regularShipping.querySelector('input[type="radio"]');
    if (r) r.value = baseShippingCost;
  }
  if (expressShipping) {
    expressShipping.dataset.cost = expressCost;
    const r = expressShipping.querySelector('input[type="radio"]');
    if (r) r.value = expressCost;
  }

  currentShippingCost = baseShippingCost;

  const baseSubtotal = checkoutItems.reduce((sum, item) => sum + (item.price * (item.qty || 1)), 0);

  if (checkoutItemsList) {
    checkoutItemsList.innerHTML = "";
    checkoutItems.forEach((item, idx) => {
      const row = document.createElement("div");
      row.style.display = "flex";
      row.style.justifyContent = "space-between";
      row.style.alignItems = "center";
      row.style.marginBottom = idx === checkoutItems.length - 1 ? "0" : "8px";
      row.style.fontSize = "13px";

      const titleText = `${item.qty || 1}x ${escapeHtml(item.title)}`;
      const priceVal = formatRupiah(item.price * (item.qty || 1));

      row.innerHTML = `
        <span style="color: var(--text-dark); max-width: 65%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${escapeHtml(item.title)}">${titleText}</span>
        <span style="font-weight: 600; color: var(--text-dark);">${priceVal}</span>
      `;
      checkoutItemsList.appendChild(row);
    });
  }

  if (checkoutSubtotalEl) {
    checkoutSubtotalEl.textContent = formatRupiah(baseSubtotal);
  }

  function updateTotal() {
    if (shippingCostEl) {
      shippingCostEl.textContent = formatRupiah(currentShippingCost);
    }
    const total = baseSubtotal > 0 ? baseSubtotal + currentShippingCost + adminFee : 0;
    if (grandTotalEl) {
      grandTotalEl.textContent = formatRupiah(total);
    }
  }

  shippingLabels.forEach((label) => {
    const radio = label.querySelector('input[type="radio"]');

    label.addEventListener("click", () => {
      shippingLabels.forEach((l) => l.classList.remove("active"));
      label.classList.add("active");
      if (radio) radio.checked = true;

      const cost = parseInt(label.dataset.cost || (radio ? radio.value : String(baseShippingCost)), 10);
      currentShippingCost = cost;
      updateTotal();
    });

    if (radio && radio.checked) {
      shippingLabels.forEach((l) => l.classList.remove("active"));
      label.classList.add("active");
      currentShippingCost = parseInt(label.dataset.cost || radio.value || String(baseShippingCost), 10);
    }
  });

  paymentLabels.forEach((label) => {
    const radio = label.querySelector('input[type="radio"]');
    const pType = label.dataset.type || (radio ? radio.value : "");

    label.addEventListener("click", () => {
      paymentLabels.forEach((l) => l.classList.remove("active"));
      label.classList.add("active");
      if (radio) radio.checked = true;

      if (bcaBox) bcaBox.style.display = pType === "bca" ? "block" : "none";
      if (mandiriBox) mandiriBox.style.display = pType === "mandiri" ? "block" : "none";
    });
  });

  updateTotal();

  const btnPayOrder = document.getElementById("btnPayOrder");
  if (btnPayOrder) {
    btnPayOrder.addEventListener("click", () => {
      window.location.href = "checkout-done.html";
    });
  }

  const vaCopyBtns = document.querySelectorAll(".copy-account-button");
  vaCopyBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const code = btn.dataset.code || "8271081234567890";
      alert("Nomor VA: " + code);
    });
  });
});
