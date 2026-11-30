document.addEventListener("DOMContentLoaded", () => {
  
  const daftarTautanBagian = document.querySelectorAll('a[href^="#"]');
  daftarTautanBagian.forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (targetId && targetId !== "#") {
        const elemenTujuan = document.querySelector(targetId);
        if (elemenTujuan) {
          e.preventDefault();
          elemenTujuan.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });
});
