const latestOrderCode = "ZS-240001";

const paymentTotals = {
  subtotal: 75000,
  shipping: 22000,
  adminFee: 2000,
  total: 99000
};

function formatRupiah(num) {
  let n = num || 0;
  let str = n.toString();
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
  const timerElementement = document.querySelector(".payment-countdown");
  const subtotalEl = document.getElementById("paySubtotal");
  const shippingEl = document.getElementById("payShipping");
  const adminEl = document.getElementById("payAdmin");
  const totalEl = document.getElementById("payTotal");
  const paymentOrderCodeEl = document.getElementById("paymentOrderCode");

  if (paymentOrderCodeEl) {
    paymentOrderCodeEl.textContent = "Pesanan #" + latestOrderCode;
  }

  if (subtotalEl) subtotalEl.textContent = formatRupiah(paymentTotals.subtotal);
  if (shippingEl) shippingEl.textContent = formatRupiah(paymentTotals.shipping);
  if (adminEl) adminEl.textContent = formatRupiah(paymentTotals.adminFee);
  if (totalEl) totalEl.textContent = formatRupiah(paymentTotals.total);

  if (timerElement) {
    let timeLeft = 10 * 60;
    const timerInterval = setInterval(function () {
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        timerElement.textContent = "00:00:00";
        return;
      }
      timeLeft--;
      const hours = "00";
      let minutes = Math.floor(timeLeft / 60).toString();
      let seconds = (timeLeft % 60).toString();
      if (minutes.length < 2) minutes = "0" + minutes;
      if (seconds.length < 2) seconds = "0" + seconds;
      timerElement.textContent = hours + ":" + minutes + ":" + seconds;
    }, 1000);
  }
});
