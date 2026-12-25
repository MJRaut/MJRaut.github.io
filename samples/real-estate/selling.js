// Take-home calculator: sale price, minus our 1.4% fee, minus the mortgage.
const form = document.querySelector('#takehome');
const money = n => (n < 0 ? '-$' : '$') + Math.abs(Math.round(n)).toLocaleString('en-US');
const put = (id, text) => { document.getElementById(id).textContent = text; };
function update() {
  const price = +form.price.value, owed = +form.owed.value, fee = price * 0.014;
  put('priceOut', money(price)); put('owedOut', money(owed));
  put('fee', money(fee)); put('left', money(price - fee - owed));
}
form.addEventListener('input', update);
update();
