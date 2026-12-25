// Three small demos, each in its own block. All data below is made up.
const $ = s => document.querySelector(s);
const clock = m => `${(Math.floor(m / 60) + 11) % 12 + 1}:${String(m % 60).padStart(2, '0')} ${m < 720 ? 'am' : 'pm'}`;

/* 1. Seat finder ---------------------------------------------------- */
{
  const floor = $('#floor'), needs = [...document.querySelectorAll('.opt input')];
  const tables = [[60, 70], [290, 70], [520, 70], [60, 300], [290, 300], [520, 300]];
  const taken = new Set([1, 2, 4, 7, 9, 10, 13, 14, 16, 19, 22, 24, 27, 28, 31, 33]);
  const seats = tables.flatMap(([x, y], t) => Array.from({ length: 6 }, (_, i) => ({
    id: t * 6 + i + 1, x: x + 32 + (i % 3) * 58, y: i < 3 ? y - 6 : y + 106,
    window: t < 3 && i < 3, socket: t % 3 !== 1, quiet: t % 3 === 2, table: t, spot: i,
  })));
  let yours = null;

  const suits = s => needs.every(n => !n.checked || s[n.value]);
  const isFree = s => !taken.has(s.id);
  const roomy = s => seats.filter(o => o.table === s.table && Math.abs(o.spot - s.spot) === 1 && (o.spot < 3) === (s.spot < 3) && isFree(o)).length;
  const facts = s => [s.window && 'by the window', s.socket && 'with a socket', s.quiet && 'in the quiet end'].filter(Boolean).join(', ');

  floor.innerHTML = `<rect class="zone" x="490" y="8" width="262" height="484"/><path class="wall" d="M440 496H756V4H4V496H320"/>
    <path class="pane" d="M50 4H240M280 4H470M510 4H710"/><text x="380" y="492" text-anchor="middle">Door</text><text x="621" y="250" text-anchor="middle">Quiet end</text>` +
    tables.map(([x, y]) => `<rect class="table" x="${x}" y="${y + 16}" width="180" height="68" rx="10"/>`).join('') +
    seats.map(s => `<g class="s" data-id="${s.id}" transform="translate(${s.x} ${s.y})"${isFree(s) ? ' tabindex="0" role="button"' : ''}><circle r="19"/></g>`).join('');

  function draw() {
    const good = seats.filter(s => isFree(s) && suits(s));
    floor.querySelectorAll('.s').forEach(g => {
      const s = seats[g.dataset.id - 1];
      g.setAttribute('class', `s ${!isFree(s) ? 'taken' : s.id === yours ? 'yours' : suits(s) ? 'fit' : ''}`);
      if (isFree(s)) { g.setAttribute('aria-label', `Seat ${s.id}${facts(s) ? ', ' + facts(s) : ''}`); g.setAttribute('aria-pressed', s.id === yours); }
    });
    const mine = seats[yours - 1];
    $('#seatSay').textContent = mine ? `Seat ${mine.id} is yours${facts(mine) ? ': ' + facts(mine) : ''}.` :
      good.length ? `${good.length} free ${good.length === 1 ? 'seat suits' : 'seats suit'} you.` : 'Nothing fits all of that. Try dropping one.';
    $('#best').disabled = !good.length;
  }
  const choose = id => { if (!taken.has(id)) { yours = yours === id ? null : id; draw(); } };
  floor.addEventListener('click', e => { const g = e.target.closest('.s'); if (g) choose(+g.dataset.id); });
  floor.addEventListener('keydown', e => {
    const g = e.target.closest('.s');
    if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); choose(+g.dataset.id); }
  });
  needs.forEach(n => n.addEventListener('change', () => { yours = null; draw(); }));
  $('#best').addEventListener('click', () => {
    yours = seats.filter(s => isFree(s) && suits(s)).sort((a, b) => roomy(b) - roomy(a))[0].id;
    draw();
  });
  draw();
}

/* 2. Late bus: planned every ten minutes, plus the usual delay for that hour */
{
  const delay = { 7: 4, 8: 9, 9: 7, 10: 3, 11: 2, 12: 3, 13: 3, 14: 2, 15: 5, 16: 7, 17: 9, 18: 6, 19: 3, 20: 1, 21: 1, 22: 1 };
  const slider = $('#leave');
  $('#ticks').innerHTML = Array.from({ length: 21 }, (_, i) => `<path d="M${640 - i * 30} 190v${i % 5 ? 8 : 16}" stroke="#1c1552" stroke-width="3"/>${i % 5 ? '' : `<text x="${640 - i * 30}" y="228" text-anchor="middle" font-size="17" fill="#1c1552">${i ? i + ' min' : 'Here'}</text>`}`).join('');
  function update() {
    const at = +slider.value;
    // Look back far enough to include earlier buses that are still on their way.
    let planned = Math.floor((at - 20) / 10) * 10, real;
    do { planned += 10; real = planned + (delay[Math.floor(planned / 60)] ?? 1); } while (real < at);
    const wait = real - at, late = real - planned;
    $('#leaveOut').textContent = clock(at);
    slider.setAttribute('aria-valuetext', clock(at));
    $('#busArt').setAttribute('style', `transform:translateX(${490 - wait * 30}px)`);
    $('#arrive').textContent = `${wait === 0 ? 'It’s pulling in now' : `You’ll wait ${wait} ${wait === 1 ? 'minute' : 'minutes'}`}. The ${clock(planned)} turns up at ${clock(real)}, ${late} ${late === 1 ? 'minute' : 'minutes'} late.`;
  }
  slider.addEventListener('input', update);
  update();
}

/* 3. Thirsty: soil dries each day; water it once it drops below the line */
{
  const slider = $('#dry'), chart = $('#chart'), loss = [9, 7, 8, 11, 12, 8, 6, 7, 10, 13, 11, 8, 7, 9];
  const X = d => 56 + d * (640 / 14), Y = v => 290 - v * 2.7;
  function update() {
    const line = +slider.value, watered = [];
    let level = 82, path = `M${X(0)} ${Y(level)}`;
    loss.forEach((drop, i) => {
      level -= drop; path += `L${X(i + 1)} ${Y(level)}`;
      if (level < line) { watered.push([i + 1, level]); level = 82; path += `V${Y(level)}`; }
    });
    chart.innerHTML = [0, 50, 100].map(v => `<path d="M56 ${Y(v)}H696" stroke="#d9d5ee" stroke-width="2"/><text x="46" y="${Y(v) + 5}" text-anchor="end">${v}%</text>`).join('') +
      `<rect x="56" y="${Y(line)}" width="640" height="${290 - Y(line)}" fill="#ffe1cf"/><path d="M56 ${Y(line)}H696" stroke="#ff6a1a" stroke-width="4"/>` +
      `<path d="${path}" fill="none" stroke="#1c1552" stroke-width="5" stroke-linejoin="round"/>` +
      watered.map(([d, v]) => `<path transform="translate(${X(d)} ${Y(v) + 26})" d="M0-18C9-6 13 0 13 6a13 13 0 0 1-26 0c0-6 4-12 13-24z" fill="#1e88d2" stroke="#fff" stroke-width="3"/>`).join('') +
      [1, 7, 14].map(d => `<text x="${X(d)}" y="318" text-anchor="middle">Day ${d}</text>`).join('');
    $('#dryOut').textContent = `${line}%`;
    const days = watered.map(w => w[0]);
    $('#plantSay').textContent = `Water it ${days.length === 1 ? 'once' : days.length === 2 ? 'twice' : days.length + ' times'} in two weeks: ${days.length > 1 ? 'days' : 'day'} ${days.length > 1 ? days.slice(0, -1).join(', ') + ' and ' : ''}${days.at(-1)}.`;
  }
  slider.addEventListener('input', update);
  update();
}

/* Resume and contact */
$('#print').addEventListener('click', () => window.print());
$('#copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText('mira@example.com'); $('#copied').textContent = 'Email copied.'; }
  catch { $('#copied').textContent = 'Your browser blocked copying. Select the address above instead.'; }
});
