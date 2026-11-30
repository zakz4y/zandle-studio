const PROFIL_BAWAAN = {
  name: "Zacky Achmad",
  phone: "081234567890",
  city: "jakarta",
  cost: 22000,
  cityLabel: "Jakarta",
  postalCode: "65141",
  address: "Jl. Terusan Ijen No. 12, Klojen, Kota Malang, Jawa Timur"
};

const daftarPesanan = [
  {
    code: "ZS-240001",
    date: "30 Nov 2026",
    status: "dikirim",
    statusLabel: "Dikirim",
    subtotal: 75000,
    shipping: 22000,
    biayaAdmin: 2000,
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
    biayaAdmin: 2000,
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

let profilSaatIni = {
  name: PROFIL_BAWAAN.name,
  phone: PROFIL_BAWAAN.phone,
  city: PROFIL_BAWAAN.city,
  cost: PROFIL_BAWAAN.cost,
  cityLabel: PROFIL_BAWAAN.cityLabel,
  postalCode: PROFIL_BAWAAN.postalCode,
  address: PROFIL_BAWAAN.address
};

let daftarPesananPengguna = [];
for (let i = 0; i < daftarPesanan.length; i++) {
  daftarPesananPengguna.push(daftarPesanan[i]);
}

function formatRupiah(number) {
  let str = (number || 0).toString();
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

document.addEventListener("DOMContentLoaded", function () {
  const tabs = document.querySelectorAll(".tab-penyaring");
  const navViewBtns = document.querySelectorAll(".tombol-tampilan-akun");
  const panelOrders = document.getElementById("panelOrders");
  const panelProfile = document.getElementById("panelProfile");
  const dropdownProfileLink = document.getElementById("dropdownProfileLink");
  const dropdownOrderLink = document.getElementById("dropdownOrderLink");

  const ordersTable = document.getElementById("ordersTable");
  const isiTabelPesanan = document.getElementById("ordersTableBody");
  const tampilanPesananKosong = document.getElementById("ordersEmptyState");
  const halamanPesanan = document.getElementById("ordersPagination");

  let penyaringTabAktif = "all";
  let kodePesananMenungguPembatalan = null;

  function tampilkanDaftarPesanan() {
    if (!isiTabelPesanan) return;
    isiTabelPesanan.innerHTML = "";

    const filtered = [];
    for (let i = 0; i < daftarPesananPengguna.length; i++) {
      if (penyaringTabAktif === "all" || daftarPesananPengguna[i].status === penyaringTabAktif) {
        filtered.push(daftarPesananPengguna[i]);
      }
    }

    if (filtered.length === 0) {
      if (ordersTable) ordersTable.style.display = "none";
      if (tampilanPesananKosong) tampilanPesananKosong.style.display = "block";
      if (halamanPesanan) halamanPesanan.style.display = "none";
      return;
    }

    if (ordersTable) ordersTable.style.display = "table";
    if (tampilanPesananKosong) tampilanPesananKosong.style.display = "none";
    if (halamanPesanan) halamanPesanan.style.display = "flex";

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

      isiTabelPesanan.appendChild(tr);
    }

    pasangAksiTombol();
  }

  function pasangAksiTombol() {
    if (!isiTabelPesanan) return;
    const actionBtns = isiTabelPesanan.querySelectorAll(".action-btn");
    actionBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const code = btn.dataset.code;
        const action = btn.dataset.action;

        let order = null;
        for (let i = 0; i < daftarPesananPengguna.length; i++) {
          if (daftarPesananPengguna[i].code === code) {
            order = daftarPesananPengguna[i];
            break;
          }
        }
        if (!order) return;

        if (action === "cancel") {
          const konfirmasi = confirm("Batalkan pesanan #" + code + "?\nPesanan yang dibatalkan tidak bisa dikembalikan.");
          if (konfirmasi) {
            order.status = "dibatalkan";
            order.statusLabel = "Dibatalkan";
            tampilkanDaftarPesanan();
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

  tampilkanDaftarPesanan();

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) { t.classList.remove("active"); });
      tab.classList.add("active");
      penyaringTabAktif = tab.dataset.tab;
      tampilkanDaftarPesanan();
    });
  });

  function gantiPanel(targetId) {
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
      gantiPanel(target);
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
      gantiPanel("panelProfile");
      location.hash = "#profil";
    });
  }

  if (dropdownOrderLink) {
    dropdownOrderLink.addEventListener("click", function (e) {
      e.preventDefault();
      gantiPanel("panelOrders");
      location.hash = "#pesanan";
    });
  }

  if (window.location.hash === "#profil") {
    gantiPanel("panelProfile");
  }

  const formProfil = document.getElementById("profileAddressForm");
  const masukanNamaProfil = document.getElementById("profileName");
  const masukanTeleponProfil = document.getElementById("profilePhone");
  const pilihanKotaProfil = document.getElementById("profileCity");
  const masukanKodePosProfil = document.getElementById("profilePostalCode");
  const masukanAlamatProfil = document.getElementById("profileAddress");
  const namaPenggunaSamping = document.getElementById("sidebarUserName");
  const teleponPenggunaSamping = document.getElementById("sidebarUserPhone");
  const namaPenggunaNavigasi = document.getElementById("navUsername");
  const pemberitahuanSimpanProfil = document.getElementById("profileSaveNotice");

  if (masukanNamaProfil) masukanNamaProfil.value = profilSaatIni.name;
  if (masukanTeleponProfil) masukanTeleponProfil.value = profilSaatIni.phone;
  if (pilihanKotaProfil) pilihanKotaProfil.value = profilSaatIni.city;
  if (masukanKodePosProfil) masukanKodePosProfil.value = profilSaatIni.postalCode;
  if (masukanAlamatProfil) masukanAlamatProfil.value = profilSaatIni.address;

  function perbaruiRincianSamping(prof) {
    if (namaPenggunaSamping) namaPenggunaSamping.textContent = prof.name;
    if (teleponPenggunaSamping) teleponPenggunaSamping.textContent = prof.phone;
    if (namaPenggunaNavigasi) {
      const nameParts = prof.name.split(" ");
      namaPenggunaNavigasi.textContent = nameParts[0].toLowerCase();
    }
  }

  perbaruiRincianSamping(profilSaatIni);

  if (formProfil) {
    formProfil.addEventListener("submit", function (e) {
      e.preventDefault();

      let cost = 22000;
      let cityLabel = "Jakarta";
      if (pilihanKotaProfil && pilihanKotaProfil.selectedOptions && pilihanKotaProfil.selectedOptions[0]) {
        const opt = pilihanKotaProfil.selectedOptions[0];
        cost = parseInt(opt.dataset ? opt.dataset.cost : "22000", 10) || 22000;
        cityLabel = (opt.dataset && opt.dataset.label) ? opt.dataset.label : (opt.text || "Jakarta");
      }

      profilSaatIni.name = masukanNamaProfil ? masukanNamaProfil.value.trim() : PROFIL_BAWAAN.name;
      profilSaatIni.phone = masukanTeleponProfil ? masukanTeleponProfil.value.trim() : PROFIL_BAWAAN.phone;
      profilSaatIni.city = pilihanKotaProfil ? pilihanKotaProfil.value : PROFIL_BAWAAN.city;
      profilSaatIni.cost = cost;
      profilSaatIni.cityLabel = cityLabel;
      profilSaatIni.postalCode = masukanKodePosProfil ? masukanKodePosProfil.value.trim() : PROFIL_BAWAAN.postalCode;
      profilSaatIni.address = masukanAlamatProfil ? masukanAlamatProfil.value.trim() : PROFIL_BAWAAN.address;

      perbaruiRincianSamping(profilSaatIni);

      if (pemberitahuanSimpanProfil) {
        pemberitahuanSimpanProfil.style.display = "inline-block";
        setTimeout(function () {
          pemberitahuanSimpanProfil.style.display = "none";
        }, 3000);
      }
    });
  }

  const pageBtns = document.querySelectorAll(".navigasi-halaman .tombol-halaman");
  pageBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const txt = btn.textContent;
      if (btn.disabled || txt.includes("Prev") || txt.includes("Next")) return;
      pageBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
    });
  });
});
