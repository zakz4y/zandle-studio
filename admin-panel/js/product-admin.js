document.addEventListener("DOMContentLoaded", function() {
  var tombolTambahProduk = document.getElementById("addProductBtn");

  if (tombolTambahProduk) {
    tombolTambahProduk.addEventListener("click", function() {
      var name = prompt("Masukkan nama produk baru:");
      if (name === null) return;
      name = name.trim();
      if (name === "") {
        alert("Nama produk tidak boleh kosong.");
        return;
      }
      var price = prompt("Masukkan harga produk (contoh: 85000):");
      if (price === null) return;
      price = price.trim();
      if (price === "" || isNaN(Number(price))) {
        alert("Harga produk tidak valid.");
        return;
      }
      alert('Produk "' + name + '" berhasil ditambahkan ke katalog.');
    });
  }

  document.querySelectorAll(".product-btn-edit").forEach(function(btn) {
    btn.addEventListener("click", function(e) {
      var card = e.target.closest(".product-card");
      var titleEl = card.querySelector(".product-card-title");
      var currentTitle = titleEl.textContent.trim();
      var newName = prompt('Edit nama produk "' + currentTitle + '":', currentTitle);
      if (newName === null) return;
      newName = newName.trim();
      if (newName === "") {
        alert("Nama produk tidak boleh kosong.");
        return;
      }
      titleEl.textContent = newName;
      alert('Produk berhasil diperbarui menjadi "' + newName + '".');
    });
  });

  document.querySelectorAll(".product-btn-delete").forEach(function(btn) {
    btn.addEventListener("click", function(e) {
      var card = e.target.closest(".product-card");
      var title = card.querySelector(".product-card-title").textContent.trim();
      if (confirm('Produk "' + title + '" akan dihapus dari katalog. Tindakan ini tidak dapat dibatalkan.')) {
        card.style.transition = "opacity 0.2s ease, transform 0.2s ease";
        card.style.opacity = "0";
        card.style.transform = "scale(0.9)";
        setTimeout(function() { card.remove(); }, 200);
        alert('Produk "' + title + '" berhasil dihapus dari sistem.');
      }
    });
  });

  var masukanPencarian = document.querySelector(".admin-search-input");
  if (masukanPencarian) {
    masukanPencarian.addEventListener("input", function(e) {
      var q = e.target.value.toLowerCase();
      document.querySelectorAll(".product-card").forEach(function(card) {
        var text = card.textContent.toLowerCase();
        card.style.display = text.includes(q) ? "" : "none";
      });
    });
  }
});
