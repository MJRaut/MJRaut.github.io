// Pocket Weather: weather picker, menu filters, opening hours and booking form.
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

/* Weather picker: changes the window scene and suggests a drink */
const picks = {
  rain: ['Cardamom mocha', 'Dark chocolate, a double shot and enough spice to dry your socks.'],
  cold: ['Brown butter latte', 'Sweet, salty and hot enough to hold with both hands.'],
  hot: ['Cold brew and orange', 'Eighteen hours in the making. Gone in about four minutes.'],
};

function setWeather(weather) {
  const [name, why] = picks[weather];
  document.body.dataset.weather = weather;
  $('#pickName').textContent = name;
  $('#pickWhy').textContent = why;
  $$('#items li').forEach(li => li.classList.toggle('today', $('h3', li).textContent === name));
}
$$('.hero .picker input').forEach(input => input.addEventListener('change', () => setWeather(input.value)));
setWeather($('.hero .picker input:checked').value);

/* Menu filters */
let category = 'all';
function filterMenu() {
  const veganOnly = $('#vegan').checked;
  let shown = 0;
  $$('#items li').forEach(li => {
    const match = (category === 'all' || li.dataset.cat === category) && (!veganOnly || 'vegan' in li.dataset);
    li.hidden = !match;
    shown += match;
  });
  $('#count').textContent = `Showing ${shown} ${shown === 1 ? 'thing' : 'things'}`;
}
$$('.tabs button').forEach(button => button.addEventListener('click', () => {
  category = button.dataset.filter;
  $$('.tabs button').forEach(b => b.setAttribute('aria-pressed', b === button));
  filterMenu();
}));
$('#vegan').addEventListener('change', filterMenu);
filterMenu();

/* Opening hours, in minutes from midnight. Index 0 is Sunday. */
const hours = [[510, 900], [450, 1020], [450, 1020], [450, 1020], [450, 1020], [450, 1260], [510, 1260]];
const clock = m => `${((m / 60 | 0) + 11) % 12 + 1}${m % 60 ? ':' + String(m % 60).padStart(2, '0') : ''} ${m < 720 ? 'am' : 'pm'}`;

function showStatus(now = new Date()) {
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const [open, close] = hours[day];
  $('#status').textContent =
    mins < open ? `Closed now. Opens today at ${clock(open)}.` :
    mins < close ? `Open now, until ${clock(close)}.` :
    `Closed now. Opens tomorrow at ${clock(hours[(day + 1) % 7][0])}.`;
  $$('#hours tr').forEach(tr => tr.classList.toggle('now', tr.dataset.days.split(',').includes(String(day))));
}
showStatus();

/* Booking form */
const form = $('#bookForm');
const localDate = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
form.date.min = localDate(new Date());

const rules = {
  name: v => v.trim() ? '' : 'Add a name for the booking.',
  date: v => !v ? 'Choose a date.' : v < form.date.min ? 'Choose today or a later date.' : '',
  time: v => {
    if (!v) return 'Choose a time.';
    if (!form.date.value) return '';
    const [h, m] = v.split(':').map(Number);
    const [open, close] = hours[new Date(form.date.value + 'T12:00').getDay()];
    const mins = h * 60 + m;
    return mins < open || mins > close - 60 ? `Choose between ${clock(open)} and ${clock(close - 60)} that day.` : '';
  },
  people: v => v >= 3 && v <= 8 ? '' : 'Tables can be booked for 3 to 8 people.',
};
function check(name) {
  const input = form.elements[name];
  const message = rules[name](input.value);
  $(`#${name}-e`).textContent = message;
  input.setAttribute('aria-invalid', Boolean(message));
  input.setAttribute('aria-describedby', `${name}-e`);
  return !message;
}
form.addEventListener('submit', event => {
  event.preventDefault();
  $('#done').textContent = '';
  const bad = Object.keys(rules).filter(name => !check(name));
  if (bad.length) return form.elements[bad[0]].focus();
  // Connect a form service here for a live business.
  $('#done').textContent = 'All filled in correctly. Pocket Weather is a concept brand, so no booking was sent.';
});

/* Gift cards
   This site ships with a demo checkout. To take real payments, create one payment
   link per amount in the business's own Stripe or Razorpay account and paste them here.
   Payment links are public. Never put a secret key in this file. */
const paymentLinks = { 15: '', 25: '', 50: '', 100: '' };
const gift = $('#giftForm'), checkout = $('#checkout');

function updateGift() {
  const sum = `$${gift.amount.value}`;
  $('#cardSum').textContent = sum;
  $('#payBtn').textContent = `Pay ${sum}`;
  $('#cardTo').textContent = gift.to.value.trim() ? `For ${gift.to.value.trim()}` : 'For someone nice';
}
gift.addEventListener('input', event => {
  updateGift();
  const error = $(`#${event.target.name}-e`);
  if (error) { error.textContent = ''; event.target.removeAttribute('aria-invalid'); }
});
updateGift();

gift.addEventListener('submit', event => {
  event.preventDefault();
  $('#giftDone').textContent = '';
  const problems = {
    to: gift.to.value.trim() ? '' : 'Add the name to print on the card.',
    mail: /^\S+@\S+\.\S+$/.test(gift.mail.value.trim()) ? '' : 'Add an email address like name@example.com.',
  };
  for (const [name, text] of Object.entries(problems)) {
    $(`#${name}-e`).textContent = text;
    gift.elements[name].setAttribute('aria-invalid', Boolean(text));
    gift.elements[name].setAttribute('aria-describedby', `${name}-e`);
  }
  const first = Object.keys(problems).find(name => problems[name]);
  if (first) return gift.elements[first].focus();

  const link = paymentLinks[gift.amount.value];
  if (link) return location.assign(link);
  $('#coTitle').textContent = `Pay $${gift.amount.value}`;
  $('#coFor').textContent = `Gift card for ${gift.to.value.trim()}`;
  $('#coErr').textContent = '';
  checkout.showModal();
});

checkout.addEventListener('click', async event => {
  const button = event.target.closest('[data-pay]');
  if (!button) return;
  if (button.dataset.pay === 'cancel') return checkout.close();
  const buttons = $$('button', checkout), label = button.textContent;
  $('#coErr').textContent = '';
  buttons.forEach(b => { b.disabled = true; }); // stops a double click paying twice
  button.textContent = 'Checking…';
  await new Promise(done => setTimeout(done, 900));
  buttons.forEach(b => { b.disabled = false; });
  button.textContent = label;
  if (!checkout.open) return; // closed with Escape while checking
  if (button.dataset.pay === 'fail') {
    $('#coErr').textContent = 'The card was declined and nothing was charged. Try again or use another card.';
    return button.focus();
  }
  const sum = gift.amount.value, name = gift.to.value.trim();
  checkout.close('paid');
  gift.reset();
  updateGift();
  $('#giftDone').textContent = `Demo payment of $${sum} for ${name} worked. No money moved and no gift card was sent.`;
});
checkout.addEventListener('close', () => {
  if (checkout.returnValue !== 'paid') $('#giftDone').textContent = 'Payment cancelled. Your details are still here.';
  checkout.returnValue = '';
});
