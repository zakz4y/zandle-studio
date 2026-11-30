const kodePesananTerbaru = "ZS-240001";

const totalPembayaranZandle = {
  subtotal: 75000,
  shipping: 22000,
  biayaAdmin: 2000,
  total: 99000
};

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

document.addEventListener("DOMContentLoaded", function () {
  const timerEl = document.querySelector(".penghitung-waktu-pembayaran");
  const subtotalEl = document.getElementById("paySubtotal");
  const shippingEl = document.getElementById("payShipping");
  const adminEl = document.getElementById("payAdmin");
  const totalEl = document.getElementById("payTotal");
  const paymentOrderCodeEl = document.getElementById("paymentOrderCode");

  if (paymentOrderCodeEl) {
    paymentOrderCodeEl.textContent = "Pesanan #" + kodePesananTerbaru;
  }

  if (subtotalEl) subtotalEl.textContent = formatRupiah(totalPembayaranZandle.subtotal);
  if (shippingEl) shippingEl.textContent = formatRupiah(totalPembayaranZandle.shipping);
  if (adminEl) adminEl.textContent = formatRupiah(totalPembayaranZandle.adminFee);
  if (totalEl) totalEl.textContent = formatRupiah(totalPembayaranZandle.total);

  if (timerEl) {
    let timeLeft = 10 * 60;
    const interval = setInterval(function () {
      if (timeLeft <= 0) {
        clearInterval(interval);
        timerEl.textContent = "00:00:00";
        return;
      }
      timeLeft--;
      const hours = "00";
      let minutes = Math.floor(timeLeft / 60).toString();
      let seconds = (timeLeft % 60).toString();
      if (minutes.length < 2) minutes = "0" + minutes;
      if (seconds.length < 2) seconds = "0" + seconds;
      timerEl.textContent = hours + ":" + minutes + ":" + seconds;
    }, 1000);
  }
});
