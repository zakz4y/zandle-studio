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

  document.querySelectorAll(".tombol-ubah-produk").forEach(function(tombol) {
    tombol.addEventListener("click", function(kejadian) {
      var kartu = kejadian.target.closest(".kartu-produk");
      var elemenJudul = kartu.querySelector(".judul-kartu-produk");
      var judulSaatIni = elemenJudul.textContent.trim();
      var namaBaru = prompt('Edit nama produk "' + judulSaatIni + '":', judulSaatIni);
      if (namaBaru === null) return;
      namaBaru = namaBaru.trim();
      if (namaBaru === "") {
        alert("Nama produk tidak boleh kosong.");
        return;
      }
      elemenJudul.textContent = namaBaru;
      alert('Produk berhasil diperbarui menjadi "' + namaBaru + '".');
    });
  });

  document.querySelectorAll(".tombol-hapus-produk").forEach(function(tombol) {
    tombol.addEventListener("click", function(kejadian) {
      var kartu = kejadian.target.closest(".kartu-produk");
      var judul = kartu.querySelector(".judul-kartu-produk").textContent.trim();
      if (confirm('Produk "' + judul + '" akan dihapus dari katalog. Tindakan ini tidak dapat dibatalkan.')) {
        kartu.style.transition = "opacity 0.2s ease, transform 0.2s ease";
        kartu.style.opacity = "0";
        kartu.style.transform = "scale(0.9)";
        setTimeout(function() { kartu.remove(); }, 200);
        alert('Produk "' + judul + '" berhasil dihapus dari sistem.');
      }
    });
  });

  var masukanPencarian = document.querySelector(".masukan-pencarian-admin");
  if (masukanPencarian) {
    masukanPencarian.addEventListener("input", function(e) {
      var q = e.target.value.toLowerCase();
      document.querySelectorAll(".kartu-produk").forEach(function(card) {
        var text = card.textContent.toLowerCase();
        card.style.display = text.includes(q) ? "" : "none";
      });
    });
  }
});
