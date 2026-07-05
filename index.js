/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║           WEDDING INVITATION — DATA CONFIGURATION           ║
 * ║  Edit this file to personalize every detail of the invite.  ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

window.WEDDING = {

  /* ── COUPLE ──────────────────────────────────────────────── */
  groom: {
    firstName: "Arjun",
    lastName:  "Sharma",
    fullName:  "Arjun Sharma",
  },
  bride: {
    firstName: "Priya",
    lastName:  "Mehta",
    fullName:  "Priya Mehta",
  },

  /* ── WEDDING DATE ─────────────────────────────────────────── */
  weddingDate: {
    day:   12,
    month: "July",
    year:  2026,
    displayShort: "12 · 07 · 2026",
    displayLong:  "Sunday, the 12th of July 2026",
  },

  /* ── SCRATCH CARD REVEAL ──────────────────────────────────── */
  scratchDate: {
    month: "JULY",
    day:   "12",
    year:  "2026",
  },

  /* ── HEADER / SPIRITUAL ────────────────────────────────────── */
  header: {
    spiritualMotif:   "🕉️",
    spiritualText:    "Shri Ganeshaya Namah",
    inviteIntro:      "With boundless joy and the blessings of our families,\nwe joyfully invite you to witness\nthe sacred union of",
    footerMessage:    "Made with love, for the people we love.",
  },

  /* ── VENUE ──────────────────────────────────────────────── */
  venue: {
    name:    "Taj Palace Banquet Hall",
    address: "2 Man Singh Road, New Delhi,\nIndia – 110011",
    emoji:   "🏛️",
    mapsUrl: "https://maps.google.com/?q=Taj+Palace+New+Delhi",
  },

  /* ── FESTIVITIES / EVENTS ─────────────────────────────────── */
  events: [
    {
      name:      "Sangeet Night",
      date:      "July 10, 2026",
      time:      "7:00 PM onwards",
      emoji:     "🎶",
      dressCode: "Ethnic Festive",
      dressColors: ["#D4A857", "#8B2535", "#4A7C59"],
      mapsUrl:   "https://maps.google.com/?q=Taj+Palace+New+Delhi",
    },
    {
      name:      "Shera Bandi",
      date:      "July 11, 2026",
      time:      "9:00 AM",
      emoji:     "👑",
      dressCode: "Royal Gold & Ivory",
      dressColors: ["#C8973A", "#FFFFF0"],
      mapsUrl:   "https://maps.google.com/?q=Taj+Palace+New+Delhi",
    },
    {
      name:      "Phere (Wedding Ceremony)",
      date:      "July 12, 2026",
      time:      "11:00 AM",
      emoji:     "🔥",
      dressCode: "Traditional Red & Pink",
      dressColors: ["#8B2535", "#C4687A"],
      mapsUrl:   "https://maps.google.com/?q=Taj+Palace+New+Delhi",
    },
    {
      name:      "Grand Reception",
      date:      "July 12, 2026",
      time:      "7:00 PM",
      emoji:     "✨",
      dressCode: "Black Tie & Gold",
      dressColors: ["#1a1a2e", "#C8973A"],
      mapsUrl:   "https://maps.google.com/?q=Taj+Palace+New+Delhi",
    },
    {
      name:      "Carnival Celebration",
      date:      "July 13, 2026",
      time:      "4:00 PM",
      emoji:     "🎡",
      dressCode: "Bright & Festive",
      dressColors: ["#FF6B9D", "#4FC3F7", "#FFD54F"],
      mapsUrl:   "https://maps.google.com/?q=Taj+Palace+New+Delhi",
    },
    {
      name:      "After Party",
      date:      "July 13, 2026",
      time:      "9:00 PM – Late",
      emoji:     "🥂",
      dressCode: "Chic & Glam",
      dressColors: ["#000000", "#E040FB"],
      mapsUrl:   "https://maps.google.com/?q=Taj+Palace+New+Delhi",
    },
  ],

  /* ── PHOTO CAROUSEL ─────────────────────────────────────────
   *  Each item has a caption and either:
   *    imageUrl  → a real photo URL (relative or absolute)
   *    gradient  → a CSS gradient fallback (shown when no imageUrl)
   *    emoji     → decorative emoji shown on gradient cards
   * ─────────────────────────────────────────────────────────── */
  photos: [
    {
      caption:  "The moment we knew",
      gradient: "linear-gradient(135deg,#C4687A,#8B2535)",
      emoji:    "💑",
      // imageUrl: "images/photo1.jpg",   ← uncomment & set path to use a real photo
    },
    {
      caption:  "Cherry blossom walks",
      gradient: "linear-gradient(135deg,#C8973A,#7B5E2A)",
      emoji:    "🌸",
      // imageUrl: "images/photo2.jpg",
    },
    {
      caption:  "Our first adventure",
      gradient: "linear-gradient(135deg,#4A7C59,#2D5038)",
      emoji:    "🏔️",
      // imageUrl: "images/photo3.jpg",
    },
    {
      caption:  "Stargazing together",
      gradient: "linear-gradient(135deg,#6B4C8B,#3D2560)",
      emoji:    "🌙",
      // imageUrl: "images/photo4.jpg",
    },
  ],

  /* ── RSVP ───────────────────────────────────────────────── */
  rsvp: {
    /* Where form data is sent.
       Set to a Formspree/Netlify/your own endpoint URL,
       or leave empty "" to log to console (demo mode). */
    submitEndpoint: "",

    phoneCountryCodes: [
      { flag: "🇮🇳", code: "+91",  label: "India" },
      { flag: "🇺🇸", code: "+1",   label: "USA" },
      { flag: "🇬🇧", code: "+44",  label: "UK" },
      { flag: "🇦🇺", code: "+61",  label: "Australia" },
      { flag: "🇦🇪", code: "+971", label: "UAE" },
      { flag: "🇸🇬", code: "+65",  label: "Singapore" },
    ],

    partySizeOptions: [
      "Just me (1)",
      "2 Guests",
      "3 Guests",
      "4 Guests",
      "5+ Guests",
    ],

    thankyouTitle:   "Thank You!",
    thankyouMessage: "Your RSVP has been beautifully received.\nWe can't wait to celebrate with you.\n\nWith love,",
  },
};