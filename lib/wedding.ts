// All invitation content lives here: edit this file to customise the site.

export const wedding = {
  partner1: "Chrishani",
  partner2: "Nuwantha",
  monogram: ["C", "N"] as const,

  // Public address of the site, used for guest links and link previews.
  // Leave empty to use whatever domain the admin page is opened on.
  baseUrl: "",

  eventName: "Wedding",
  dateShort: "30 . 01 . 27",
  dateLong: "30 January 2027",
  start: "2027-01-30T15:30:00+05:30",
  end: "2027-01-30T23:30:00+05:30",

  parents: [
    // Entries left empty are hidden on the site
    { label: "Parents of the Bride", names: "Leonard & Thushari Alahakoon" },
    { label: "Parents of the Groom", names: "Keerthi Wickramasinghe & Suvene Nanayakkara" },
  ],

  // Where the wedding mass takes place
  church: {
    name: "St. Anthony's Church",
    area: "Kirimatiyagara",
    address: "Kirimatiyagara, Sri Lanka",
    mapQuery: "St. Anthony's Church, Kirimatiyagara, Sri Lanka",
  },

  // Reception venue (shown on the map)
  venue: {
    name: "Villa Suzana",
    area: "Negombo",
    address: "Pamunugama Rd, Negombo",
    mapQuery: "Villa Suzana, Pamunugama Road, Negombo, Sri Lanka",
  },

  // Order of the day, shown as cards in the Details section
  events: [
    { title: "Wedding Mass", time: "3:30 PM", icon: "rings", note: "St. Anthony's Church, Kirimatiyagara" },
    { title: "Reception", time: "6:30 PM", icon: "glass", note: "Villa Suzana, Pamunugama Rd, Negombo" },
    { title: "Dinner & Celebration", time: "To follow", icon: "utensils", note: "Celebrate with us" },
  ],

  // Add phone numbers like { label: "Chrishani · 07X XXX XXXX", href: "tel:07XXXXXXXX", whatsapp: false }
  contacts: [
    { label: "Chrishani · 076 039 6986", href: "tel:+94760396986", whatsapp: false },
    { label: "Nuwantha · 071 522 4912", href: "tel:+94715224912", whatsapp: false },
  ] as { label: string; href: string; whatsapp: boolean }[],

  maxGuests: 6,

  // Google Apps Script web app that saves RSVPs to the sheet (google-apps-script/Code.gs).
  rsvpScriptUrl: "https://script.google.com/macros/s/AKfycbzgOgOPLbIz2hnlr9BZrPWbAoRWDJu6UeAgGZaQszYIuIVGN1YXXqrVaiqH_jbwRUj00w/exec",
};

export const coupleNames = `${wedding.partner1} & ${wedding.partner2}`;

// Link-preview image for WhatsApp, Facebook, etc.
export const ogImage = { url: "/assets/og-chrishani-nuwantha.jpg", width: 1200, height: 1200, alt: `${coupleNames} · ${wedding.eventName}` };

export const mapsLink =
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(wedding.venue.mapQuery);

export const churchMapsLink =
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(wedding.church.mapQuery);

export const mapsEmbed =
  "https://maps.google.com/maps?q=" + encodeURIComponent(wedding.venue.mapQuery) + "&z=14&output=embed";
