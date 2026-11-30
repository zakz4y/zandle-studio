function formatRupiah(num) {
  let n = num || 0;
  let str = n.toString();
  let result = "";
  let count = 0;
  for (let i = str.length - 1; i >= 0; i--) {
    result = str[i] + result;
    count++;
    if (count % 3 === 0 && i !== 0) {
      result = "." + result;
    }
  }
  return "Rp " + result;
}

const latestOrderCode = "ZS-240001";

const orders = [
  {
    code: "ZS-240001",
    date: "30 Nov 2026",
    status: "dibuat",
    statusLabel: "Diproses",
    subtotal: 75000,
    shipping: 22000,
    adminFee: 2000,
    total: 99000,
    items: [
      {
        title: "Lilin Aromaterapi Lavender",
        options: "Sage Green • 200ml • Label: Zandle Studio",
        price: 75000,
        qty: 1
      }
    ]
  }
];

document.addEventListener("DOMContentLoaded", function () {
  const subtotalEl = document.getElementById("doneSubtotal");
  const shippingEl = document.getElementById("doneShipping");
  const adminEl = document.getElementById("doneAdmin");
  const totalEl = document.getElementById("doneTotal");
  const doneOrderCodeEl = document.getElementById("doneOrderCode");
  const doneItemsList = document.getElementById("doneItemsList");

  let currentOrder = null;

  for (let i = 0; i < orders.length; i++) {
    if (orders[i].code === latestOrderCode) {
      currentOrder = orders[i];
      break;
    }
  }

  if (!currentOrder && orders.length > 0) {
    currentOrder = orders[0];
  }

  if (currentOrder) {
    if (doneOrderCodeEl) {
      doneOrderCodeEl.textContent = "#" + currentOrder.code;
    }

    if (doneItemsList && currentOrder.items && currentOrder.items.length > 0) {
      let html = "";
      for (let i = 0; i < currentOrder.items.length; i++) {
        const item = currentOrder.items[i];
        const titleText = (item.qty && item.qty > 1 ? item.qty + "x " : "") + item.title;
        const specText = item.options || item.desc || "Lilin Aromaterapi Signature";
        const priceText = formatRupiah((item.price || 0) * (item.qty || 1));
        html += '<div class="done-item-row">';
        html += '<div class="done-item-meta">';
        html += '<span class="done-item-name">' + titleText + '</span>';
        html += '<span class="done-item-spec">' + specText + '</span>';
        html += '</div>';
        html += '<span class="done-item-price">' + priceText + '</span>';
        html += '</div>';
      }
      doneItemsList.innerHTML = html;
    }

    if (subtotalEl) subtotalEl.textContent = formatRupiah(currentOrder.subtotal);
    if (shippingEl) shippingEl.textContent = formatRupiah(currentOrder.shipping);
    if (adminEl) adminEl.textContent = formatRupiah(currentOrder.adminFee);
    if (totalEl) totalEl.textContent = formatRupiah(currentOrder.total);
  } else {
    if (doneOrderCodeEl) {
      doneOrderCodeEl.textContent = "#" + latestOrderCode;
    }
  }
});
