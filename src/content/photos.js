// كل الصور ملفات في الريبو، مفيش طلب خارجي وقت الفتح.
const BASE = import.meta.env.BASE_URL;

export const photo = (path) => `${BASE}${path}`;

// الهيرو: تلات لقطات، الستريب بيمشي بينهم مع السكرول.
export const HERO_SHOTS = ["img/hero-1.jpg", "img/hair.jpg", "img/look-2.jpg"].map(photo);

export const SCENES = {
  interior: photo("img/interior.jpg"),
  interiorDark: photo("img/interior-dark.jpg"),
  wash: photo("img/wash.jpg"),
  blow: photo("img/blow.jpg"),
  nails: photo("img/nails.jpg"),
  gel: photo("img/gel.jpg"),
  skin: photo("img/skin.jpg"),
  mask: photo("img/mask.jpg"),
  makeup: photo("img/makeup.jpg"),
  hair: photo("img/hair.jpg"),
  touch: photo("img/touch.jpg"),
  bridal: photo("img/look-3.jpg"),
};

export const LOOKS = [
  { id: "violet", src: photo("img/look-1.jpg") },
  { id: "closeup", src: photo("img/look-2.jpg") },
  { id: "bridal", src: photo("img/look-3.jpg") },
  { id: "street", src: photo("img/look-4.jpg") },
  { id: "nails", src: photo("img/nails.jpg") },
  { id: "blow", src: photo("img/blow.jpg") },
];

export const TEAM = ["img/team-1.jpg", "img/team-2.jpg", "img/team-3.jpg"].map(photo);

// صورة كل خدمة، ومفتاحها الآي دي.
export const SERVICE_PHOTOS = {
  "cut-and-blow": "img/blow.jpg",
  "blow-dry": "img/hero-1.jpg",
  "full-colour": "img/hair.jpg",
  balayage: "img/hair.jpg",
  keratin: "img/wash.jpg",
  "day-makeup": "img/look-2.jpg",
  "evening-makeup": "img/look-2.jpg",
  "bridal-makeup": "img/look-3.jpg",
  lashes: "img/hero-3.jpg",
  manicure: "img/nails.jpg",
  "gel-pedicure": "img/gel.jpg",
  facial: "img/skin.jpg",
  brows: "img/touch.jpg",
};

export const servicePhoto = (id) => photo(SERVICE_PHOTOS[id] || "img/interior.jpg");
