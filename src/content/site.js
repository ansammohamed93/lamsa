const PHONE = "+201000000000";

export const site = {
  name: { ar: "لمسة", en: "Lamsa" },
  suffix: { ar: "أتيليه تجميل", en: "Beauty atelier" },
  area: { ar: "سان ستيفانو، الإسكندرية", en: "San Stefano, Alexandria" },
  city: { ar: "الإسكندرية، مصر", en: "Alexandria, Egypt" },
  // ===== Contact details. This block is the only place these values live:
  // change them here and every page, icon and button on the site follows.
  // The tel: and wa.me: links are built from `phone`, so editing that one value
  // updates the call link and the WhatsApp button together. phoneLabel is only
  // how the number is printed. Placeholders on purpose: example.com is the
  // reserved documentation domain and 0100 000 0000 is not a working line, so a
  // demo can never ring a stranger.
  phone: PHONE,
  phoneLabel: "+20 100 000 0000",
  phoneHref: `tel:${PHONE}`,
  whatsapp: `https://wa.me/${PHONE.replace(/^\+/, "")}`,
  email: "hello@example.com",
  map: "https://www.google.com/maps/search/?api=1&query=San+Stefano%2C+Alexandria",
  hours: {
    ar: ["السبت للخميس، من 10:00 لـ 21:00", "الجمعة، من 12:00 لـ 20:00"],
    en: ["Sat to Thu, 10:00 to 21:00", "Friday, 12:00 to 20:00"],
  },
};
