export const copy = {
  meta: {
    title: "Lamsa | Beauty atelier in San Stefano",
    desc: "Hair, makeup, nails and skin at Lamsa, San Stefano. The price and the time are on the page before you book.",
  },

  common: {
    name: "Lamsa",
    suffix: "Beauty atelier",
    langLabel: "العربية",
    menu: "Menu",
    close: "Close",
    themeDark: "Dark mode",
    themeLight: "Light mode",
    book: "Book on WhatsApp",
    currency: "EGP",
    min: "min",
    from: "from",
    back: "Back",
    skip: "Skip to content",
    demo: "Demo site. Names and prices are examples and booking is not live.",
  },

  nav: { home: "Home", services: "Services", looks: "Looks", studio: "Atelier", reviews: "Reviews", visit: "Visit" },

  hero: {
    kicker: "San Stefano, Alexandria",
    title: "Lamsa",
    line: "Hair, makeup, nails and skin. The chair is yours alone, from the appointment to the last touch.",
    cta: "Book on WhatsApp",
    cta2: "Services and prices",
    shots: ["Hair", "Wash and dry", "Makeup"],
    scroll: "Scroll",
    note: "Today, 10:00 to 21:00",
  },

  ticker: ["Cut and finish", "Balayage", "Bridal makeup", "Gel", "Deep cleanse", "Brows", "Keratin", "Blow-dry"],

  services: {
    eyebrow: "Services",
    title: "Every service with its price and its time",
    text: "Four groups, and each price and duration is on the page before you book.",
    more: "All services and prices",
    all: "All services",
    note: "Prices in EGP. Long hair or a big lift can take longer, and we say so before we start.",
    groups: [
      { id: "hair", label: "Hair", line: "Cut, colour, balayage, keratin" },
      { id: "makeup", label: "Makeup", line: "Day, evening, bridal, lashes" },
      { id: "nails", label: "Nails", line: "Manicure, gel, pedicure" },
      { id: "skin", label: "Skin", line: "Cleanse, brows" },
    ],
  },

  catalogue: [
    {
      id: "cut-and-blow",
      group: "hair",
      name: "Cut and finish",
      price: 450,
      minutes: 60,
      blurb: "After a look at your face shape and how your hair falls.",
      includes: ["Dry cut or on washed hair", "Blow-dry and final finish"],
    },
    {
      id: "blow-dry",
      group: "hair",
      name: "Blow-dry and finish",
      price: 500,
      minutes: 45,
      blurb: "Smooth, wavy or curly.",
      includes: ["Wash and conditioner", "Heat that suits your hair"],
    },
    {
      id: "full-colour",
      group: "hair",
      name: "Full colour",
      price: 1600,
      minutes: 120,
      blurb: "One colour, roots to ends.",
      includes: ["Strand test", "Full colour", "Mask after the colour"],
    },
    {
      id: "balayage",
      group: "hair",
      name: "Balayage and light",
      price: 2400,
      minutes: 180,
      blurb: "A gradual lift in several tones.",
      includes: ["Lift on strands", "Toner to the final tone", "Care after the lift"],
    },
    {
      id: "keratin",
      group: "hair",
      name: "Keratin and protein",
      price: 3200,
      minutes: 180,
      blurb: "Smoothing that lasts about three months.",
      includes: ["Cleansing wash", "Smoothing session", "Care notes for after"],
    },
    {
      id: "day-makeup",
      group: "makeup",
      name: "Day makeup",
      price: 900,
      minutes: 60,
      blurb: "Light, for work and daytime.",
      includes: ["Skin prep", "Eyes and face", "Set"],
    },
    {
      id: "evening-makeup",
      group: "makeup",
      name: "Evening makeup",
      price: 1200,
      minutes: 75,
      blurb: "Graphic eye and light.",
      includes: ["Skin prep", "Lashes", "Set for the night"],
    },
    {
      id: "bridal-makeup",
      group: "makeup",
      name: "Bridal makeup",
      price: 2800,
      minutes: 150,
      blurb: "Includes a full trial before the day.",
      includes: ["Trial before the wedding", "Makeup on the day", "Lashes and veil"],
    },
    {
      id: "lashes",
      group: "makeup",
      name: "Lashes",
      price: 400,
      minutes: 30,
      blurb: "Strips or one by one.",
      includes: ["Measure and pick", "Application", "How to take them off"],
    },
    {
      id: "manicure",
      group: "nails",
      name: "Manicure",
      price: 350,
      minutes: 45,
      blurb: "Clean, shape and polish.",
      includes: ["Shape and cuticle care", "Polish"],
    },
    {
      id: "gel-pedicure",
      group: "nails",
      name: "Gel and pedicure",
      price: 550,
      minutes: 60,
      blurb: "Gel that lasts about three weeks.",
      includes: ["Full pedicure", "Gel polish", "Cure under the lamp"],
    },
    {
      id: "facial",
      group: "skin",
      name: "Deep cleanse",
      price: 900,
      minutes: 60,
      blurb: "A deep clean and hydration for your skin type.",
      includes: ["Cleanse and exfoliate", "Extractions", "Mask and moisture"],
    },
    {
      id: "brows",
      group: "skin",
      name: "Brow shaping",
      price: 250,
      minutes: 20,
      blurb: "Wax or thread, whichever you prefer.",
      includes: ["Shape with wax or thread", "Tidy with tweezers"],
    },
  ],

  touch: {
    eyebrow: "The touch map",
    title: "Drag across the photo",
    text: "Every point is a service and its time. Drag from one side to the other.",
    hint: "Drag",
    points: [
      { label: "Hair", service: "Cut and finish", minutes: 60, x: 22, y: 54 },
      { label: "Brows", service: "Brow shaping", minutes: 20, x: 70, y: 17 },
      { label: "Skin", service: "Deep cleanse", minutes: 60, x: 64, y: 45 },
      { label: "Lips", service: "Evening makeup", minutes: 75, x: 84, y: 37 },
      { label: "Nails", service: "Manicure", minutes: 45, x: 14, y: 89 },
    ],
  },

  looks: {
    eyebrow: "Looks",
    title: "From the atelier",
    text: "Photographs of the team's work, not a catalogue.",
    more: "See all the looks",
    captions: {
      violet: "Violet light",
      closeup: "Eye makeup",
      bridal: "Bridal",
      street: "Day",
      nails: "Nails",
      blow: "Blow-dry",
    },
  },

  atelier: {
    eyebrow: "The room",
    title: "A quiet atelier in San Stefano",
    text: "Four chairs, daylight, and room to talk before anything starts. No standing and waiting.",
    hoursTitle: "Hours",
    addressTitle: "Where",
    cta: "See the atelier",
  },

  team: {
    eyebrow: "The team",
    title: "The hands on the work",
    text: "Three specialists, one thing each.",
    members: [
      { name: "Mariam Adel", role: "Cut and finish" },
      { name: "Nour El Sherbiny", role: "Makeup" },
      { name: "Salma Fouad", role: "Nails and skin" },
    ],
  },

  ritual: {
    eyebrow: "Before you come",
    title: "Booking in three steps",
    steps: [
      { title: "Send a message", text: "Tell us the service and the day that suits you." },
      { title: "We confirm", text: "You get the price and the time, and the consultation has its own slot." },
      { title: "Come and sit", text: "The chair is held in your name, with no standing around." },
    ],
  },

  bridal: {
    eyebrow: "Bridal",
    title: "The bridal package books a month ahead",
    text: "A full trial before the day, hair and makeup on the day, nails the day before.",
    cta: "Ask about the package",
  },

  reviews: {
    eyebrow: "Reviews",
    title: "After they get up from the chair",
    items: [
      { quote: "The consultation alone changed my mind about the cut, and it came out better than the photo I brought.", name: "Heba A.", service: "Cut and finish" },
      { quote: "I booked evening makeup the day before. The appointment was on time and it took what they said it would.", name: "Sara M.", service: "Evening makeup" },
      { quote: "First time I leave a salon already knowing what it costs.", name: "Dina H.", service: "Full colour" },
    ],
  },

  visit: {
    eyebrow: "Visit",
    title: "San Stefano, Alexandria",
    text: "By appointment, and we take the last booking at 8:30 pm.",
    hoursTitle: "Hours",
    addressTitle: "Where",
    mapLabel: "Open the map",
    cta: "Book on WhatsApp",
  },

  footer: {
    linksTitle: "Site",
    contactTitle: "Contact",
    hoursTitle: "Hours",
  },

  servicesPage: {
    eyebrow: "Services",
    title: "The full list",
    text: "Every service with its time and price, without having to ask.",
  },

  servicePage: {
    priceLabel: "Price",
    durationLabel: "Time",
    includesTitle: "What it includes",
    bookLabel: "Book this service",
    otherTitle: "Other services",
    back: "All services",
    noteTitle: "Before you come",
    note: "Prices are confirmed on WhatsApp before booking, and long hair or a big lift can take longer.",
  },

  looksPage: {
    eyebrow: "Looks",
    title: "Work from the atelier",
    text: "Every photograph is the team's own work.",
  },

  studioPage: {
    eyebrow: "Atelier",
    title: "Four chairs and daylight",
    text: "The room is small on purpose: four chairs, each with its own mirror and light. The consultation comes before any service, and the price is said before we start.",
    teamTitle: "The team",
    spaceTitle: "The room",
  },

  reviewsPage: {
    eyebrow: "Reviews",
    title: "What clients say",
    text: "Words from clients who booked at the atelier.",
  },

  visitPage: {
    eyebrow: "Visit",
    title: "Talk to us before you book",
    text: "The consultation is free and booking is by appointment. Message on WhatsApp whenever suits you.",
    hoursTitle: "Hours",
    addressTitle: "Where",
    mapLabel: "Open the map",
  },
};
