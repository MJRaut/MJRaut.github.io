// Search page: the street, the results list, saved homes and the details window.
const $ = s => document.querySelector(s);
const form = $('#search'), street = $('#street'), list = $('#list'), dialog = $('#detail');

/* Saved homes are remembered in this browser when storage is available */
let saved = [];
try { saved = JSON.parse(localStorage.getItem('saved-homes')) || []; } catch { /* storage is off */ }
function toggleSaved(id) {
  saved = saved.includes(id) ? saved.filter(x => x !== id) : [...saved, id];
  try { localStorage.setItem('saved-homes', JSON.stringify(saved)); } catch { /* storage is off */ }
}

/* The street */
let x = 42;
street.innerHTML = `<rect y="400" width="1680" height="30" fill="#17263a"/>` + HOMES.map(h => {
  const at = x; x += h.look.w + 13;
  const top = h.look.floors * 78 + 14;
  return `<g class="plot" data-id="${h.id}" transform="translate(${at} 400)" tabindex="0" role="button" aria-label="${h.name}, ${money(h.price)}, ${h.beds} bedrooms"><rect class="hit" x="-6" y="${-top - 90}" width="${h.look.w + 12}" height="${top + 90}"/>${drawHouse(h.look)}<g class="sign" transform="translate(${h.look.w / 2} -20)"><rect x="-56" y="-24" width="112" height="36" rx="4"/><text text-anchor="middle" y="1">${money(h.price)}</text></g></g>`;
}).join('');
street.addEventListener('click', e => { const g = e.target.closest('.plot'); if (g) openHome(g.dataset.id); });
street.addEventListener('keydown', e => {
  const g = e.target.closest('.plot');
  if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openHome(g.dataset.id); }
});

/* Results */
const sorters = { low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, size: (a, b) => b.size - a.size };
function render() {
  const found = HOMES.filter(h =>
    (!form.type.value || h.type === form.type.value) && h.beds >= +form.beds.value &&
    h.price <= +form.max.value && (!form.garden.checked || h.garden) &&
    (!$('#savedOnly').checked || saved.includes(h.id))).sort(sorters[$('#sort').value]);

  document.querySelectorAll('.plot').forEach(g => g.classList.toggle('off', !found.some(h => h.id === g.dataset.id)));
  $('#count').textContent = found.length === 1 ? '1 home for sale' : `${found.length} homes for sale`;
  list.innerHTML = found.length ? found.map(card).join('') :
    `<div class="none"><p>${$('#savedOnly').checked && !saved.length ? 'You haven’t saved any homes yet. Use the Save button on a home you like.' : 'No homes match all of that. Try a higher price or fewer bedrooms.'}</p><button class="btn" type="button" data-reset>Show every home</button></div>`;
}
function card(h) {
  const isSaved = saved.includes(h.id);
  return `<article class="home">
    <button class="pic" type="button" data-open="${h.id}" aria-label="See ${h.name}"><svg viewBox="-70 -360 ${h.look.w + 140} 372" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><rect x="-900" width="2400" height="12" fill="#17263a"/>${h.garden ? tree(-38, .9) : ''}${drawHouse(h.look)}</svg></button>
    <div class="facts"><p class="price">${money(h.price)}</p><h3>${h.name}</h3>
    <p>${h.beds} bed, ${h.baths} bath, ${h.size.toLocaleString('en-US')} sq ft${h.garden ? ', garden' : ''}</p>
    <div class="acts"><button type="button" class="link" data-open="${h.id}">See this home</button><button type="button" class="link" data-save="${h.id}" aria-pressed="${isSaved}">${isSaved ? 'Saved' : 'Save'}</button></div></div></article>`;
}
form.addEventListener('change', render);
form.addEventListener('submit', e => e.preventDefault());
$('#sort').addEventListener('change', render);
$('#savedOnly').addEventListener('change', render);
list.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.open) openHome(b.dataset.open);
  if (b.dataset.save) { toggleSaved(b.dataset.save); render(); list.querySelector(`[data-save="${b.dataset.save}"]`)?.focus(); }
  if ('reset' in b.dataset) { form.reset(); $('#savedOnly').checked = false; render(); }
});

/* Floor plan: living space on the left, then bathrooms and bedrooms */
function plan(h) {
  const rooms = [['Living room', 0, 0, 190, 150], ['Kitchen', 0, 150, 190, 110]];
  const n = h.beds, rw = 330, bw = rw / Math.ceil(n / 2);
  for (let i = 0; i < n; i++) {
    const row = i % 2, col = i >> 1;
    rooms.push([`Bed ${i + 1}`, 190 + col * bw, row ? 160 : 0, bw, 100]);
  }
  if (n % 2) rooms.push(['Store', 190 + (n >> 1) * bw, 160, bw, 100]);
  const hb = 170 / h.baths;
  for (let i = 0; i < h.baths; i++) rooms.push(['Bath', 350 + i * hb, 100, hb, 60]);
  rooms.push(['Hall', 190, 100, 160, 60]);
  return `<svg viewBox="-6 -6 532 272" role="img" aria-label="Simplified floor plan of ${h.name}">${rooms.map(([t, x, y, w, ht]) => `<rect x="${x}" y="${y}" width="${w}" height="${ht}"/><text x="${x + w / 2}" y="${y + ht / 2 + 5}" text-anchor="middle">${t}</text>`).join('')}</svg>`;
}

/* Details window with a monthly cost estimate */
function openHome(id) {
  const h = HOMES.find(h => h.id === id);
  dialog.innerHTML = `<button type="button" class="close" data-close>Close</button>
    <div class="d-pic"><svg viewBox="-120 -360 ${h.look.w + 240} 372" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><rect x="-1500" width="4000" height="12" fill="#17263a"/>${h.garden ? tree(-70) + tree(h.look.w + 60, .8) : ''}${drawHouse(h.look)}</svg></div>
    <div class="d-body"><h2 id="dTitle">${h.name}</h2><p class="price">${money(h.price)}</p>
      <p>${h.beds} bed, ${h.baths} bath, ${h.size.toLocaleString('en-US')} sq ft${h.garden ? ', garden' : ''}</p><p class="desc">${h.text}</p>
      <a class="btn" href="contact.html?about=viewing&home=${h.id}">Arrange a viewing</a></div>
    <div class="d-plan"><h3>Layout</h3>${plan(h)}<p>Simplified, not to scale.</p></div>
    <form class="d-cost"><h3>What it might cost each month</h3>
      <label>Deposit <output data-o="dep"></output><input type="range" name="dep" min="5" max="60" value="20"></label>
      <label>Interest rate <output data-o="rate"></output><input type="range" name="rate" min="1" max="10" step="0.1" value="5.5"></label>
      <label>Years <output data-o="years"></output><input type="range" name="years" min="10" max="35" value="25"></label>
      <p class="monthly" aria-live="polite"></p><p>An estimate for repayments only, not a loan offer.</p></form>`;
  const cost = dialog.querySelector('.d-cost');
  const update = () => {
    const dep = +cost.dep.value, rate = +cost.rate.value, years = +cost.years.value;
    const loan = h.price * (1 - dep / 100), r = rate / 1200, n = years * 12;
    dialog.querySelector('[data-o=dep]').textContent = `${dep}% (${money(h.price * dep / 100)})`;
    dialog.querySelector('[data-o=rate]').textContent = `${rate.toFixed(1)}%`;
    dialog.querySelector('[data-o=years]').textContent = years;
    dialog.querySelector('.monthly').textContent = `${money(loan * r / (1 - (1 + r) ** -n))} a month`;
  };
  cost.addEventListener('input', update);
  update();
  dialog.showModal();
  dialog.scrollTop = 0;
}
dialog.addEventListener('click', e => { if (e.target === dialog || e.target.closest('[data-close]')) dialog.close(); });

render();
