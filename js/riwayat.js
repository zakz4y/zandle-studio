const DEFAULT_PROFILE = {
  name: "Zacky Achmad",
  phone: "081234567890",
  city: "jakarta",
  cost: 22000,
  cityLabel: "Jakarta",
  postalCode: "65141",
  address: "Jl. Terusan Ijen No. 12, Klojen, Kota Malang, Jawa Timur"
};

const zandle_orders = [
  {
    code: "ZS-240001",
    date: "30 Nov 2026",
    status: "dikirim",
    statusLabel: "Dikirim",
    subtotal: 75000,
    shipping: 22000,
    adminFee: 2000,
    total: 99000,
    shippingAddress: {
      receiver: "Zacky Achmad",
      phone: "081234567890",
      address: "Jl. Terusan Ijen No. 12, Klojen",
      city: "Kota Malang",
      postal: "65141"
    },
    items: [
      {
        title: "Lilin Aromaterapi Lavender",
        options: "Sage Green \u2022 200ml",
        price: 75000,
        qty: 1
      }
    ]
  },
  {
    code: "ZS-240002",
    date: "15 Nov 2026",
    status: "selesai",
    statusLabel: "Selesai",
    subtotal: 90000,
    shipping: 22000,
    adminFee: 2000,
    total: 114000,
    shippingAddress: {
      receiver: "Zacky Achmad",
      phone: "081234567890",
      address: "Jl. Terusan Ijen No. 12, Klojen",
      city: "Kota Malang",
      postal: "65141"
    },
    items: [
      {
        title: "Lilin Custom \u2014 Cream Natural",
        options: "Aroma: Vanilla Oak \u2022 150ml",
        price: 60000,
        qty: 1
      },
      {
        title: "Lilin Aromaterapi Sage",
        options: "Sage Green \u2022 100ml",
        price: 30000,
        qty: 1
      }
    ]
  }
];

let currentProfile = {
  name: DEFAULT_PROFILE.name,
  phone: DEFAULT_PROFILE.phone,
  city: DEFAULT_PROFILE.city,
  cost: DEFAULT_PROFILE.cost,
  cityLabel: DEFAULT_PROFILE.cityLabel,
  postalCode: DEFAULT_PROFILE.postalCode,
  address: DEFAULT_PROFILE.address
};

let userOrders = [];
for (let i = 0; i < zandle_orders.length; i++) {
  userOrders.push(zandle_orders[i]);
}

function formatRupiah(number) {
  let str = (number || 0).toString();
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

document.addEventListener("DOMContentLoaded", function () {
  const tabs = document.querySelectorAll(".tab-pill");
  const navViewBtns = document.querySelectorAll(".nav-view-btn");
  const panelOrders = document.getElementById("panelOrders");
  const panelProfile = document.getElementById("panelProfile");
  const dropdownProfileLink = document.getElementById("dropdownProfileLink");
  const dropdownOrderLink = document.getElementById("dropdownOrderLink");

  const ordersTable = document.getElementById("ordersTable");
  const ordersTableBody = document.getElementById("ordersTableBody");
  const ordersEmptyState = document.getElementById("ordersEmptyState");
  const ordersPagination = document.getElementById("ordersPagination");

  let currentTabFilter = "all";
  let pendingCancelOrderCode = null;

  function renderOrders() {
    if (!ordersTableBody) return;
    ordersTableBody.innerHTML = "";

    const filtered = [];
    for (let i = 0; i < userOrders.length; i++) {
      if (currentTabFilter === "all" || userOrders[i].status === currentTabFilter) {
        filtered.push(userOrders[i]);
      }
    }

    if (filtered.length === 0) {
      if (ordersTable) ordersTable.style.display = "none";
      if (ordersEmptyState) ordersEmptyState.style.display = "block";
      if (ordersPagination) ordersPagination.style.display = "none";
      return;
    }

    if (ordersTable) ordersTable.style.display = "table";
    if (ordersEmptyState) ordersEmptyState.style.display = "none";
    if (ordersPagination) ordersPagination.style.display = "flex";

    for (let i = 0; i < filtered.length; i++) {
      const order = filtered[i];
      const tr = document.createElement("tr");
      tr.dataset.status = order.status || "dibuat";

      let itemsSummary = "";
      if (order.items) {
        for (let j = 0; j < order.items.length; j++) {
          const it = order.items[j];
          if (j > 0) itemsSummary += "<br>";
          itemsSummary += "<strong>" + (it.qty || 1) + "x " + it.title + "</strong>";
        }
      }

      const firstItemNote = (order.items && order.items[0] && order.items[0].options) ? order.items[0].options : "Lilin aromaterapi buatan tangan";

      let actionButtonHtml = "";
      if (order.status === "dikirim") {
        actionButtonHtml = '<button type="button" class="btn-outline action-btn" data-action="resi" data-code="' + order.code + '" style="padding: 6px 14px; font-size: 12px;">Lacak Resi</button>';
      } else if (order.status === "selesai") {
        actionButtonHtml = '<a href="kustomisasi.html" class="btn-outline" style="padding: 6px 14px; font-size: 12px; text-decoration: none;">Beli Lagi</a>';
      } else if (order.status === "dibatalkan") {
        actionButtonHtml = '<button type="button" class="btn-outline action-btn" data-action="detail" data-code="' + order.code + '" style="padding: 6px 14px; font-size: 12px;">Detail</button>';
      } else {
        actionButtonHtml = '<div style="display: flex; gap: 6px; justify-content: flex-end; align-items: center;">';
        actionButtonHtml += '<button type="button" class="btn-outline action-btn" data-action="detail" data-code="' + order.code + '" style="padding: 6px 12px; font-size: 12px;">Detail</button>';
        actionButtonHtml += '<button type="button" class="btn-outline action-btn" data-action="cancel" data-code="' + order.code + '" style="padding: 6px 10px; font-size: 12px; color: #dc2626; border-color: #fca5a5;">Batalkan</button>';
        actionButtonHtml += '</div>';
      }

      tr.innerHTML =
        "<td><strong style=\"font-family: var(--font-mono); color: var(--color-brown-text); font-weight: 700;\">#" + order.code + "</strong></td>" +
        "<td>" + (order.date || "-") + "</td>" +
        "<td>" + itemsSummary + "<div style=\"font-size: 12px; color: var(--text-body); margin-top: 2px;\">" + firstItemNote + "</div></td>" +
        "<td><strong>" + formatRupiah(order.total || 0) + "</strong></td>" +
        "<td><span class=\"status-badge " + (order.status || "dibuat") + "\">" + (order.statusLabel || "Diproses") + "</span></td>" +
        "<td style=\"text-align: right;\">" + actionButtonHtml + "</td>";

      ordersTableBody.appendChild(tr);
    }

    bindActionButtons();
  }

  function bindActionButtons() {
    if (!ordersTableBody) return;
    const actionBtns = ordersTableBody.querySelectorAll(".action-btn");
    actionBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const code = btn.dataset.code;
        const action = btn.dataset.action;

        let order = null;
        for (let i = 0; i < userOrders.length; i++) {
          if (userOrders[i].code === code) {
            order = userOrders[i];
            break;
          }
        }
        if (!order) return;

        if (action === "cancel") {
          const konfirmasi = confirm("Batalkan pesanan #" + code + "?\nPesanan yang dibatalkan tidak bisa dikembalikan.");
          if (konfirmasi) {
            order.status = "dibatalkan";
            order.statusLabel = "Dibatalkan";
            renderOrders();
          }
          return;
        }

        if (action === "resi") {
          const nomorResi = "JNE-MLG-" + order.code.replace("ZS-", "") + "9281";
          const kotaTujuan = order.shippingAddress ? order.shippingAddress.city : "Kota Tujuan";
          alert(
            "Lacak Resi #" + order.code + "\n\n" +
            "Nomor Resi: " + nomorResi + "\n\n" +
            "\u2705 Paket dalam perjalanan ke " + kotaTujuan + "\n" +
            "\u23F3 Dikirim dari Malang oleh JNE Express\n" +
            "Tanggal Kirim: " + order.date
          );
        } else {
          
          let detailText = "Rincian Pesanan #" + order.code + "\n";
          detailText += "================================\n";
          detailText += "Tanggal: " + (order.date || "-") + "\n";
          detailText += "Status: " + (order.statusLabel || "Diproses") + "\n\n";

          if (order.shippingAddress) {
            detailText += "ALAMAT PENERIMA:\n";
            detailText += (order.shippingAddress.receiver || "") + " (" + (order.shippingAddress.phone || "") + ")\n";
            detailText += (order.shippingAddress.address || "") + "\n";
            detailText += (order.shippingAddress.city || "") + " " + (order.shippingAddress.postal || "") + "\n\n";
          }

          detailText += "ITEM DIPESAN:\n";
          if (order.items) {
            for (let i = 0; i < order.items.length; i++) {
              const it = order.items[i];
              detailText += (it.qty || 1) + "x " + it.title + " — " + formatRupiah(it.price * (it.qty || 1)) + "\n";
              if (it.options) detailText += "   " + it.options + "\n";
            }
          }

          detailText += "\n================================\n";
          detailText += "Subtotal    : " + formatRupiah(order.subtotal || 0) + "\n";
          detailText += "Ongkos Kirim: " + formatRupiah(order.shipping || 0) + "\n";
          detailText += "Biaya Layanan: " + formatRupiah(order.adminFee || 0) + "\n";
          detailText += "TOTAL       : " + formatRupiah(order.total || 0);

          alert(detailText);
        }
      });
    });
  }

  renderOrders();

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) { t.classList.remove("active"); });
      tab.classList.add("active");
      currentTabFilter = tab.dataset.tab;
      renderOrders();
    });
  });

  function switchPanel(targetId) {
    navViewBtns.forEach(function (btn) {
      if (btn.dataset.target === targetId) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });
    if (panelOrders) {
      if (targetId === "panelOrders") {
        panelOrders.classList.add("active");
      } else {
        panelOrders.classList.remove("active");
      }
    }
    if (panelProfile) {
      if (targetId === "panelProfile") {
        panelProfile.classList.add("active");
      } else {
        panelProfile.classList.remove("active");
      }
    }
  }

  navViewBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const target = btn.dataset.target;
      switchPanel(target);
      if (target === "panelProfile") {
        location.hash = "#profil";
      } else {
        location.hash = "#pesanan";
      }
    });
  });

  if (dropdownProfileLink) {
    dropdownProfileLink.addEventListener("click", function (e) {
      e.preventDefault();
      switchPanel("panelProfile");
      location.hash = "#profil";
    });
  }

  if (dropdownOrderLink) {
    dropdownOrderLink.addEventListener("click", function (e) {
      e.preventDefault();
      switchPanel("panelOrders");
      location.hash = "#pesanan";
    });
  }

  if (window.location.hash === "#profil") {
    switchPanel("panelProfile");
  }

  const profileForm = document.getElementById("profileAddressForm");
  const profileNameInput = document.getElementById("profileName");
  const profilePhoneInput = document.getElementById("profilePhone");
  const profileCitySelect = document.getElementById("profileCity");
  const profilePostalInput = document.getElementById("profilePostalCode");
  const profileAddressInput = document.getElementById("profileAddress");
  const sidebarUserName = document.getElementById("sidebarUserName");
  const sidebarUserPhone = document.getElementById("sidebarUserPhone");
  const navUsername = document.getElementById("navUsername");
  const profileSaveNotice = document.getElementById("profileSaveNotice");

  if (profileNameInput) profileNameInput.value = currentProfile.name;
  if (profilePhoneInput) profilePhoneInput.value = currentProfile.phone;
  if (profileCitySelect) profileCitySelect.value = currentProfile.city;
  if (profilePostalInput) profilePostalInput.value = currentProfile.postalCode;
  if (profileAddressInput) profileAddressInput.value = currentProfile.address;

  function updateSidebarMeta(prof) {
    if (sidebarUserName) sidebarUserName.textContent = prof.name;
    if (sidebarUserPhone) sidebarUserPhone.textContent = prof.phone;
    if (navUsername) {
      const nameParts = prof.name.split(" ");
      navUsername.textContent = nameParts[0].toLowerCase();
    }
  }

  updateSidebarMeta(currentProfile);

  if (profileForm) {
    profileForm.addEventListener("submit", function (e) {
      e.preventDefault();

      let cost = 22000;
      let cityLabel = "Jakarta";
      if (profileCitySelect && profileCitySelect.selectedOptions && profileCitySelect.selectedOptions[0]) {
        const opt = profileCitySelect.selectedOptions[0];
        cost = parseInt(opt.dataset ? opt.dataset.cost : "22000", 10) || 22000;
        cityLabel = (opt.dataset && opt.dataset.label) ? opt.dataset.label : (opt.text || "Jakarta");
      }

      currentProfile.name = profileNameInput ? profileNameInput.value.trim() : DEFAULT_PROFILE.name;
      currentProfile.phone = profilePhoneInput ? profilePhoneInput.value.trim() : DEFAULT_PROFILE.phone;
      currentProfile.city = profileCitySelect ? profileCitySelect.value : DEFAULT_PROFILE.city;
      currentProfile.cost = cost;
      currentProfile.cityLabel = cityLabel;
      currentProfile.postalCode = profilePostalInput ? profilePostalInput.value.trim() : DEFAULT_PROFILE.postalCode;
      currentProfile.address = profileAddressInput ? profileAddressInput.value.trim() : DEFAULT_PROFILE.address;

      updateSidebarMeta(currentProfile);

      if (profileSaveNotice) {
        profileSaveNotice.style.display = "inline-block";
        setTimeout(function () {
          profileSaveNotice.style.display = "none";
        }, 3000);
      }
    });
  }

  const pageBtns = document.querySelectorAll(".pagination .page-btn");
  pageBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const txt = btn.textContent;
      if (btn.disabled || txt.includes("Prev") || txt.includes("Next")) return;
      pageBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
    });
  });
});
