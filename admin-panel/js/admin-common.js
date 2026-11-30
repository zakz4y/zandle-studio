function showAdminNotice(opts) {
  alert(opts.message || "Pemberitahuan.");
  if (typeof opts.onConfirm === "function") opts.onConfirm();
}

function showAdminConfirm(opts) {
  const result = confirm(opts.message || "Apakah Anda yakin?");
  if (result && typeof opts.onConfirm === "function") opts.onConfirm();
  if (!result && typeof opts.onCancel === "function") opts.onCancel();
}

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.querySelector(".admin-search-input");
  if (searchInput) {
    searchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        const query = searchInput.value.trim().toLowerCase();
        if (query) {
          console.log("Searching admin panel for:", query);
        }
      }
    });
  }

  const currentPath = window.location.pathname.split("/").pop();
  const navItems = document.querySelectorAll(".admin-nav-item");
  navItems.forEach((item) => {
    const href = item.getAttribute("href");
    if (href && href === currentPath) {
      navItems.forEach((n) => n.classList.remove("active"));
      item.classList.add("active");
    }
  });

  const logoutBtn = document.querySelector(".admin-sidebar-bottom a[href*='login']");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      if (confirm("Apakah Anda yakin ingin keluar dari panel admin Zandle Studio?")) {
        window.location.href = "index.html";
      }
    });
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const mainAdminEl = document.querySelector(".admin-content") || document.querySelector(".login-admin-wrapper");
  if (mainAdminEl) {
    mainAdminEl.classList.add("page-enter-reveal");
  }

  const revealTargets = document.querySelectorAll(
    ".kpi-card, .chart-card, .recent-orders-card, .admin-table-container, .product-card, .profile-avatar-card, .profile-details-card, .admin-card"
  );

  if ("IntersectionObserver" in window && revealTargets.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    revealTargets.forEach((el, index) => {
      el.classList.add("scroll-reveal");
      if (index < 4 && window.scrollY < 80) {
        el.classList.add("revealed");
      } else {
        observer.observe(el);
      }
    });
  }
});
