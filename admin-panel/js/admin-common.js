function tampilkanPemberitahuanAdmin(pilihan) {
  alert(pilihan.message || "Pemberitahuan.");
  if (typeof pilihan.onConfirm === "function") pilihan.onConfirm();
}

function tampilkanKonfirmasiAdmin(pilihan) {
  const hasil = confirm(pilihan.message || "Apakah Anda yakin?");
  if (hasil && typeof pilihan.onConfirm === "function") pilihan.onConfirm();
  if (!hasil && typeof pilihan.onCancel === "function") pilihan.onCancel();
}

document.addEventListener("DOMContentLoaded", () => {
  const masukanPencarian = document.querySelector(".masukan-pencarian-admin");
  if (masukanPencarian) {
    masukanPencarian.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        const kataPencarian = masukanPencarian.value.trim().toLowerCase();
        if (kataPencarian) {
          console.log("Searching admin panel for:", kataPencarian);
        }
      }
    });
  }

  const alamatHalamanAktif = window.location.pathname.split("/").pop();
  const daftarMenuNavigasi = document.querySelectorAll(".tautan-menu-admin");
  daftarMenuNavigasi.forEach((item) => {
    const href = item.getAttribute("href");
    if (href && href === alamatHalamanAktif) {
      daftarMenuNavigasi.forEach((n) => n.classList.remove("active"));
      item.classList.add("active");
    }
  });

  const tombolKeluar = document.querySelector(".admin-sidebar-bottom a[href*='login']");
  if (tombolKeluar) {
    tombolKeluar.addEventListener("click", (e) => {
      e.preventDefault();
      if (confirm("Apakah Anda yakin ingin keluar dari panel admin Zandle Studio?")) {
        window.location.href = "index.html";
      }
    });
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const kontenUtamaAdmin = document.querySelector(".admin-content") || document.querySelector(".login-admin-wrapper");
  if (kontenUtamaAdmin) {
    kontenUtamaAdmin.classList.add("muncul-saat-halaman-dibuka");
  }

  const daftarBagianMuncul = document.querySelectorAll(
    ".kpi-card, .chart-card, .recent-orders-card, .admin-table-container, .product-card, .profile-avatar-card, .profile-details-card, .admin-card"
  );

  if ("IntersectionObserver" in window && daftarBagianMuncul.length > 0) {
    const pengamat = new IntersectionObserver(
      (daftarEntri, obs) => {
        daftarEntri.forEach((entri) => {
          if (entri.isIntersecting) {
            entri.target.classList.add("revealed");
            obs.unobserve(entri.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    daftarBagianMuncul.forEach((el, urutan) => {
      el.classList.add("muncul-saat-digulir");
      if (urutan < 4 && window.scrollY < 80) {
        el.classList.add("revealed");
      } else {
        pengamat.observe(el);
      }
    });
  }
});
