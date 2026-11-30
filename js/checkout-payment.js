const zandle_latest_order_code = "ZS-240001";

const zandle_payment_total = {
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
  const timerEl = document.querySelector(".countdown-timer");
  const subtotalEl = document.getElementById("paySubtotal");
  const shippingEl = document.getElementById("payShipping");
  const adminEl = document.getElementById("payAdmin");
  const totalEl = document.getElementById("payTotal");
  const paymentOrderCodeEl = document.getElementById("paymentOrderCode");

  if (paymentOrderCodeEl) {
    paymentOrderCodeEl.textContent = "Pesanan #" + zandle_latest_order_code;
  }

  if (subtotalEl) subtotalEl.textContent = formatRupiah(zandle_payment_total.subtotal);
  if (shippingEl) shippingEl.textContent = formatRupiah(zandle_payment_total.shipping);
  if (adminEl) adminEl.textContent = formatRupiah(zandle_payment_total.adminFee);
  if (totalEl) totalEl.textContent = formatRupiah(zandle_payment_total.total);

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
