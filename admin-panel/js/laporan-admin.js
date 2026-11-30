document.addEventListener("DOMContentLoaded", function() {
  var tableBody = document.querySelector(".admin-table tbody");
  var datePickerInput = document.getElementById("datePickerInput");
  var datePickerLabel = document.getElementById("datePickerLabel");
  var openAddBtn = document.getElementById("openAddLaporanBtn");

  var months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

  function formatTanggal(dateRaw) {
    if (!dateRaw) return dateRaw;
    var p = dateRaw.split("-");
    return p[2] + " " + months[parseInt(p[1], 10) - 1] + " " + p[0];
  }

  if (datePickerInput && datePickerLabel) {
    datePickerInput.addEventListener("change", function(e) {
      var val = e.target.value;
      if (!val) {
        datePickerLabel.textContent = "Pilih Tanggal";
        filterByDate(null);
        return;
      }
      datePickerLabel.textContent = formatTanggal(val);
      filterByDate(val);
    });
  }

  function filterByDate(selectedDateStr) {
    document.querySelectorAll(".admin-table tbody tr").forEach(function(row) {
      var dateCell = row.children[3];
      var rowDate = dateCell.getAttribute("data-date");
      if (!selectedDateStr || !rowDate || rowDate === selectedDateStr) {
        row.style.display = "";
      } else {
        row.style.display = "none";
      }
    });
  }

  if (openAddBtn) {
    openAddBtn.addEventListener("click", function() {
      var title = prompt("Judul laporan baru:");
      if (title === null) return;
      title = title.trim();
      if (title === "") {
        alert("Judul laporan tidak boleh kosong.");
        return;
      }

      var cat = prompt("Kategori laporan (contoh: Penjualan, Produksi, Keuangan):");
      if (cat === null) return;
      cat = cat.trim();
      if (cat === "") {
        alert("Kategori tidak boleh kosong.");
        return;
      }

      var dateRaw = prompt("Tanggal laporan (format: YYYY-MM-DD, contoh: 2024-12-01):");
      if (dateRaw === null) return;
      dateRaw = dateRaw.trim();

      var dateFormatted = formatTanggal(dateRaw) || dateRaw;
      var newIndex = tableBody.children.length + 1;
      var row = document.createElement("tr");
      row.innerHTML =
        '<td style="color: var(--admin-text-muted); font-weight: 500;">' + newIndex + '</td>' +
        '<td style="font-weight: 600;">' + title + '</td>' +
        '<td>' + cat + '</td>' +
        '<td style="color: var(--admin-text-muted);" data-date="' + dateRaw + '">' + dateFormatted + '</td>' +
        '<td><span class="admin-badge admin-badge-draft">Draft</span></td>' +
        '<td>' +
          '<a href="#" class="action-link btn-edit-laporan" style="margin-right: 12px;">Edit</a>' +
          '<button type="button" class="btn-delete-laporan" style="color: #dc2626; font-size: 13px; font-weight: 600;">Hapus</button>' +
        '</td>';
      tableBody.appendChild(row);
      attachRowEvents(row);
      alert('Laporan "' + title + '" berhasil ditambahkan ke daftar.');
    });
  }

  function attachRowEvents(row) {
    var delBtn = row.querySelector(".tombol-hapus-laporan");
    if (delBtn) {
      delBtn.addEventListener("click", function() {
        var rowTitle = row.children[1].textContent;
        if (confirm('Laporan "' + rowTitle + '" akan dihapus secara permanen.')) {
          row.remove();
          alert("Data laporan telah dihapus dari sistem.");
        }
      });
    }

    var editBtn = row.querySelector(".tombol-ubah-laporan");
    if (editBtn) {
      editBtn.addEventListener("click", function(e) {
        e.preventDefault();
        var currentTitle = row.children[1].textContent;
        var newTitle = prompt('Edit judul laporan "' + currentTitle + '":', currentTitle);
        if (newTitle === null) return;
        newTitle = newTitle.trim();
        if (newTitle === "") {
          alert("Judul laporan tidak boleh kosong.");
          return;
        }
        row.children[1].textContent = newTitle;
        alert('Laporan berhasil diperbarui menjadi "' + newTitle + '".');
      });
    }
  }

  document.querySelectorAll(".admin-table tbody tr").forEach(attachRowEvents);

  var filterCat = document.getElementById("filterKategori");
  if (filterCat) {
    filterCat.addEventListener("change", function() {
      var selected = filterCat.value.toLowerCase();
      document.querySelectorAll(".admin-table tbody tr").forEach(function(row) {
        var catText = row.children[2].textContent.toLowerCase();
        if (selected === "all" || catText.includes(selected)) {
          row.style.display = "";
        } else {
          row.style.display = "none";
        }
      });
    });
  }

  var masukanPencarian = document.querySelector(".masukan-pencarian-admin");
  if (masukanPencarian) {
    masukanPencarian.addEventListener("input", function(e) {
      var q = e.target.value.toLowerCase();
      document.querySelectorAll(".admin-table tbody tr").forEach(function(row) {
        var text = row.textContent.toLowerCase();
        row.style.display = text.includes(q) ? "" : "none";
      });
    });
  }
});
