function showNotice(options) {
  alert(options.message || "Notice.");
  if (typeof options.onConfirm === "function") options.onConfirm();
}

function askConfirm(options) {
  const answer = confirm(options.message || "Are you sure?");
  if (answer && typeof options.onConfirm === "function") options.onConfirm();
  if (!answer && typeof options.onCancel === "function") options.onCancel();
}

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.querySelector(".search-input");
  if (searchInput) {
    searchInput.addEventListener("keypress", (event) => {
      if (event.key === "Enter") {
        const searchWord = searchInput.value.trim().toLowerCase();
        if (searchWord) {
          console.log("Search:", searchWord);
        }
      }
    });
  }

  const pageName = window.location.pathname.split("/").pop();
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    const pageUrl = link.getAttribute("href");
    if (pageUrl && pageUrl === pageName) {
      navLinks.forEach((navLink) => navLink.classList.remove("active"));
      link.classList.add("active");
    }
  });

  const logoutLink = document.querySelector(".side-footer a[href*='index']");
  if (logoutLink) {
    logoutLink.addEventListener("click", (event) => {
      event.preventDefault();
      if (confirm("Are you sure you want to log out?")) {
        window.location.href = "index.html";
      }
    });
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const mainContent = document.querySelector(".main") || document.querySelector(".login-wrap");
  if (mainContent) {
    mainContent.classList.add("page-show");
  }

  const items = document.querySelectorAll(
    ".stat-card, .chart-card, .recent-orders-card, .table-wrap, .product-card, .profile-photo-card, .profile-info-card, .card"
  );

  if ("IntersectionObserver" in window && items.length > 0) {
    const watcher = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("shown");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach((el, index) => {
      el.classList.add("scroll-show");
      if (index < 4 && window.scrollY < 80) {
        el.classList.add("shown");
      } else {
        watcher.observe(el);
      }
    });
  }
});
