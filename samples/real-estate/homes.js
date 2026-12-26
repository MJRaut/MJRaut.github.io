// Listing data. Each home has a photo in images/ named after its id.
// plot: where the home stands in images/street.webp (left, top, width, height in pixels)
// shape: its outline, used to fade homes that do not match a search
const HOMES = [
  { id: 'lantern', name: '3 Lantern Street', type: 'house', price: 395000, beds: 3, baths: 1, size: 1120, garden: true,
    text: 'A narrow brick terrace with its original staircase and a kitchen that opens onto the garden. The roof was replaced recently. The third bedroom is small, and works better as a study.',
    plot: [28, 313, 248, 358], shape: 'M0 358V95L-12 93L124 -12L260 93L248 95V358z' },
  { id: 'quay', name: 'Flat 6, Quay House', type: 'flat', price: 285000, beds: 2, baths: 1, size: 740, garden: false,
    text: 'Second floor, facing the water, with a balcony big enough for two chairs. There is a lift. The building allows pets but not short lets.',
    plot: [289, 105, 383, 566], shape: 'M0 566V20H-6V0H383L447 38V233L383 294V566z' },
  { id: 'orchard', name: '18 Orchard Rise', type: 'house', price: 640000, beds: 4, baths: 2, size: 2010, garden: true,
    text: 'A double-fronted family house at the top of the hill. Long garden, two apple trees and a dry cellar. The bathrooms work well but look their age.',
    plot: [685, 286, 402, 385], shape: 'M0 385V124L-14 116L103 -4H299L416 116L402 124V385z' },
  { id: 'mews', name: '2 Tanner’s Mews', type: 'house', price: 448000, beds: 2, baths: 2, size: 980, garden: false,
    text: 'A former workshop on a quiet cobbled lane. High ceilings downstairs, two bedrooms with their own bathrooms above. Parking for one small car.',
    plot: [1100, 323, 276, 348], shape: 'M0 348V-6L138 75V-6L280 75V348z' },
  { id: 'station', name: 'Flat 1, 40 Station Road', type: 'flat', price: 239000, beds: 1, baths: 1, size: 560, garden: true,
    text: 'Ground floor with its own front door and a small paved garden. Seven minutes on foot to the trains. You will hear them, faintly.',
    plot: [1388, 162, 266, 509], shape: 'M0 509V-20H266V509z' },
  { id: 'harbour', name: '51 Harbour View', type: 'house', price: 815000, beds: 5, baths: 3, size: 2680, garden: true,
    text: 'Five bedrooms over three floors, with the sea from the top two. Rebuilt inside by the current owners. The garden slopes, and gets the sun all afternoon.',
    plot: [1668, 133, 392, 538], shape: 'M0 538V147L-12 145L196 -12L404 145L392 147V538z' },
  { id: 'chapel', name: '9 Chapel Walk', type: 'house', price: 525000, beds: 3, baths: 2, size: 1390, garden: true,
    text: 'Pink since 1931, according to the neighbours. Bright front room, big landing, and a garden room that was added with proper insulation.',
    plot: [2073, 295, 299, 376], shape: 'M0 376V113L-12 111L149.5 -12L311 111L299 113V376z' },
];

const money = n => '$' + Math.round(n).toLocaleString('en-US');

const photo = h => `images/${h.id}.webp`;
