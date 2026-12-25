// Listing data, plus the function that draws each home from its data.
// look: width, floors, roof, wall and door colours, windows per floor
const HOMES = [
  { id: 'lantern', name: '3 Lantern Street', type: 'house', price: 395000, beds: 3, baths: 1, size: 1120, garden: true,
    text: 'A narrow brick terrace with its original staircase and a kitchen that opens onto the garden. The roof was replaced recently. The third bedroom is small, and works better as a study.',
    look: { w: 170, floors: 2, roof: 'gable', wall: '#c9574c', door: '#e3ae3b', win: 2 } },
  { id: 'quay', name: 'Flat 6, Quay House', type: 'flat', price: 285000, beds: 2, baths: 1, size: 740, garden: false,
    text: 'Second floor, facing the water, with a balcony big enough for two chairs. There is a lift. The building allows pets but not short lets.',
    look: { w: 250, floors: 4, roof: 'flat', wall: '#f4f7f8', door: '#17263a', win: 4, balcony: true } },
  { id: 'orchard', name: '18 Orchard Rise', type: 'house', price: 640000, beds: 4, baths: 2, size: 2010, garden: true,
    text: 'A double-fronted family house at the top of the hill. Long garden, two apple trees and a dry cellar. The bathrooms work well but look their age.',
    look: { w: 260, floors: 2, roof: 'hip', wall: '#e3ae3b', door: '#1d5a49', win: 4 } },
  { id: 'mews', name: '2 Tanner’s Mews', type: 'house', price: 448000, beds: 2, baths: 2, size: 980, garden: false,
    text: 'A former workshop on a quiet cobbled lane. High ceilings downstairs, two bedrooms with their own bathrooms above. Parking for one small car.',
    look: { w: 190, floors: 2, roof: 'saw', wall: '#41607d', door: '#f6d4cb', win: 2 } },
  { id: 'station', name: 'Flat 1, 40 Station Road', type: 'flat', price: 239000, beds: 1, baths: 1, size: 560, garden: true,
    text: 'Ground floor with its own front door and a small paved garden. Seven minutes on foot to the trains. You will hear them, faintly.',
    look: { w: 180, floors: 3, roof: 'mansard', wall: '#ecc7ab', door: '#c9574c', win: 2 } },
  { id: 'harbour', name: '51 Harbour View', type: 'house', price: 815000, beds: 5, baths: 3, size: 2680, garden: true,
    text: 'Five bedrooms over three floors, with the sea from the top two. Rebuilt inside by the current owners. The garden slopes, and gets the sun all afternoon.',
    look: { w: 270, floors: 3, roof: 'gable', wall: '#2f7a64', door: '#e3ae3b', win: 3 } },
  { id: 'chapel', name: '9 Chapel Walk', type: 'house', price: 525000, beds: 3, baths: 2, size: 1390, garden: true,
    text: 'Pink since 1931, according to the neighbours. Bright front room, big landing, and a garden room that was added with proper insulation.',
    look: { w: 200, floors: 2, roof: 'gable', wall: '#ee938a', door: '#17263a', win: 3 } },
];

const money = n => '$' + Math.round(n).toLocaleString('en-US');

/* Draws a house standing on y = 0. Returns SVG markup. */
function drawHouse({ w, floors, roof, wall, door, win, balcony }) {
  const fh = 78, h = floors * fh + 14, ink = '#17263a', glass = '#cfe3ea';
  const roofs = {
    gable: `<rect x="${w * .72}" y="${-h - 88}" width="24" height="60" fill="${ink}"/><path d="M-10 ${-h}L${w / 2} ${-h - 86} ${w + 10} ${-h}z" fill="${ink}"/><circle cx="${w / 2}" cy="${-h - 32}" r="13" fill="${glass}"/>`,
    hip: `<rect x="34" y="${-h - 84}" width="26" height="50" fill="${ink}"/><rect x="${w - 60}" y="${-h - 84}" width="26" height="50" fill="${ink}"/><path d="M-12 ${-h}L40 ${-h - 62}H${w - 40}L${w + 12} ${-h}z" fill="${ink}"/>`,
    flat: `<rect x="-8" y="${-h - 14}" width="${w + 16}" height="14" fill="${ink}"/><rect x="${w - 80}" y="${-h - 44}" width="50" height="30" fill="${ink}"/>`,
    mansard: `<path d="M-6 ${-h}l14 -58h${w - 16}l14 58z" fill="${ink}"/><rect x="${w * .2}" y="${-h - 46}" width="30" height="36" fill="${glass}"/><rect x="${w * .8 - 30}" y="${-h - 46}" width="30" height="36" fill="${glass}"/>`,
    saw: `<path d="M-6 ${-h}V${-h - 60}L${w / 2} ${-h - 6}V${-h - 60}L${w + 6} ${-h}z" fill="${ink}"/>`,
  };
  const step = w / win, ww = Math.min(34, step * .5);
  let out = roofs[roof] + `<rect y="${-h}" width="${w}" height="${h}" fill="${wall}"/>`;
  const doorCol = win > 3 ? Math.floor(win / 2) : win - 1;
  for (let f = 0; f < floors; f++) for (let c = 0; c < win; c++) {
    const cx = step * (c + .5), y = -(f + 1) * fh + 14;
    if (f === 0 && c === doorCol) {
      out += `<rect x="${cx - 23}" y="-76" width="46" height="76" fill="#fff"/><rect x="${cx - 17}" y="-70" width="34" height="70" fill="${door}"/><rect x="${cx - 10}" y="-62" width="20" height="16" fill="${glass}"/><circle cx="${cx + 10}" cy="-32" r="3" fill="#fff"/>`;
    } else {
      out += `<rect x="${cx - ww / 2 - 5}" y="${y - 5}" width="${ww + 10}" height="54" fill="#fff"/><rect x="${cx - ww / 2}" y="${y}" width="${ww}" height="44" fill="${glass}"/><path d="M${cx} ${y}v44M${cx - ww / 2} ${y + 20}h${ww}" stroke="#fff" stroke-width="3"/>`;
      if (balcony && f > 0) out += `<path d="M${cx - 26} ${y + 52}h52M${cx - 26} ${y + 32}h52M${cx - 24} ${y + 32}v20M${cx - 12} ${y + 32}v20M${cx} ${y + 32}v20M${cx + 12} ${y + 32}v20M${cx + 24} ${y + 32}v20" stroke="${ink}" stroke-width="3"/>`;
    }
  }
  return out;
}
const tree = (x, s = 1) => `<g transform="translate(${x}) scale(${s})"><rect x="-4" y="-60" width="8" height="60" fill="#17263a"/><ellipse cy="-86" rx="30" ry="42" fill="#1d5a49"/></g>`;
