function formatRupiah(num) {
  let n = num || 0;
  let str = n.toString();
  let hasil = "";
  let count = 0;
  for (let i = str.length - 1; i >= 0; i--) {
    hasil = str[i] + hasil;
    count++;
    if (count % 3 === 0 && i !== 0) {
      hasil = "." + hasil;
    }
  }
  return "Rp " + hasil;
}

const kodePesananTerbaru = "ZS-240001";

const daftarPesanan = [
  {
    code: "ZS-240001",
    date: "30 Nov 2026",
    status: "dibuat",
    statusLabel: "Diproses",
    subtotal: 75000,
    shipping: 22000,
    biayaAdmin: 2000,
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

  let foundOrder = null;

  for (let i = 0; i < daftarPesanan.length; i++) {
    if (daftarPesanan[i].code === kodePesananTerbaru) {
      foundOrder = daftarPesanan[i];
      break;
    }
  }

  if (!foundOrder && daftarPesanan.length > 0) {
    foundOrder = daftarPesanan[0];
  }

  if (foundOrder) {
    if (doneOrderCodeEl) {
      doneOrderCodeEl.textContent = "#" + foundOrder.code;
    }

    if (doneItemsList && foundOrder.items && foundOrder.items.length > 0) {
      let html = "";
      for (let i = 0; i < foundOrder.items.length; i++) {
        const it = foundOrder.items[i];
        const titleText = (it.qty && it.qty > 1 ? it.qty + "x " : "") + it.title;
        const specText = it.options || it.desc || "Lilin Aromaterapi Signature";
        const priceText = formatRupiah((it.price || 0) * (it.qty || 1));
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

    if (subtotalEl) subtotalEl.textContent = formatRupiah(foundOrder.subtotal);
    if (shippingEl) shippingEl.textContent = formatRupiah(foundOrder.shipping);
    if (adminEl) adminEl.textContent = formatRupiah(foundOrder.adminFee);
    if (totalEl) totalEl.textContent = formatRupiah(foundOrder.total);
  } else {
    if (doneOrderCodeEl) {
      doneOrderCodeEl.textContent = "#" + kodePesananTerbaru;
    }
  }
});
