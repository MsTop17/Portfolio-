/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION
 * ============================================================================
 * Edit ONLY this file to update your name, tagline, bio, measurements,
 * contact details, gallery photos, and active scroll animation preset.
 * All image paths are relative so the site works on any static host.
 */

window.PORTFOLIO_DATA = {
  /* ---- IDENTITY (edit your name, tagline, and meta info here) ---- */
  identity: {
    name: "Tanishka",
    heroLine1: "Tanishka",
    heroLine2: "",
    tagline: "SELF-PORTRAIT PORTFOLIO · EDITORIAL & COMMERCIAL",
    location: "India",
    languages: "English, Hindi",
    availability: "Open for Editorial, Commercial & Lookbook bookings",
    focus: "Self-Portrait · Editorial · Commercial",
    pageTitle: "Tanishka",
    metaDescription: "Self-portrait model portfolio of Tanishka — editorial, commercial, and lookbook work.",
    footerText: "(c) Tanishka. All rights reserved.",
    faviconText: "T"
  },

  /* ---- HEADER & HERO IMAGES ---- */
  header: {
    photo: "assets/images/header/header.jpg",
    alt: "Tanishka Anwekar portrait thumbnail",
    width: 320,
    height: 320
  },

  hero: {
    photo: "assets/images/hero/hero.png",
    alt: "Tanishka Anwekar cut-out editorial self-portrait",
    width: 900,
    height: 1200
  },

  /* ---- FIXED BACKGROUND IMAGE ---- */
  background: {
    photo: "assets/images/background/bg.jpg",
    alt: "Tanishka Anwekar editorial background portrait"
  },

  /* ---- FOUR-IMAGE SCROLL ANIMATION PRESET ----
   * Options defined in js/animations.js:
   *   "card-stack"          -> Scroll-pinned overlapping card stack (default)
   *   "3d-ring"             -> 3D circular ring driven by scroll
   *   "horizontal-parallax" -> Horizontal parallax track
   */
  activePreset: "card-stack",

  fourImages: [
    {
      src: "assets/images/fourimages/img-1.jpg",
      alt: "Tanishka Anwekar self-portrait look 01",
      width: 800,
      height: 1000,
      label: "LOOK 01"
    },
    {
      src: "assets/images/fourimages/img-2.jpg",
      alt: "Tanishka Anwekar self-portrait look 02",
      width: 800,
      height: 1000,
      label: "LOOK 02"
    },
    {
      src: "assets/images/fourimages/img-3.jpg",
      alt: "Tanishka Anwekar self-portrait look 03",
      width: 800,
      height: 1000,
      label: "LOOK 03"
    },
    {
      src: "assets/images/fourimages/img-4.jpg",
      alt: "Tanishka Anwekar self-portrait look 04",
      width: 800,
      height: 1000,
      label: "LOOK 04"
    }
  ],

  /* ---- BOOK / GALLERY SPLIT SECTION ---- */
  split: {
    bookPhoto: "assets/images/sections/book.jpg",
    bookAlt: "Tanishka booking card portrait",
    bookWidth: 800,
    bookHeight: 1000,
    bookEyebrow: "DIRECT INQUIRIES",
    bookTitle: "BOOK",
    bookCopy: "Available for editorial shoots, commercial campaigns, and lookbook collaborations. All portfolio imagery is self-directed.",
    bookButton: "OPEN BOOKING FORM",
    galleryEyebrow: "FULL CATALOGUE",
    galleryTitle: "GALLERY",
    galleryCopy: "Explore the complete self-portrait archive — monochrome studies, studio framing, and editorial lookbook frames.",
    galleryButton: "VIEW FULL CATALOGUE",
    photographerPhoto: "assets/images/gallery/g20.jpg",
    photographerAlt: "Janhavi Anwekar photographer portrait",
    photographerEyebrow: "CREDIT & INQUIRIES",
    photographerTitle: "THE PHOTOGRAPHER",
    photographerEmail: "anwekar.janhavi2019@gmail.com"
  },

  /* ---- OVERLAY SECTION VIEWS (About Me, Measurements, Contact) ---- */
  sections: {
    about: {
      title: "ABOUT ME",
      photo: "assets/images/sections/about.jpeg",
      alt: "Tanishka about me portrait",
      width: 800,
      height: 1000,
      bio: "Self-directed model based in India, creating sharp editorial and commercial self-portraits with clean minimal styling.",
      rows: [
        { label: "LOCATION", value: "India" },
        { label: "LANGUAGES", value: "English, Hindi" },
        { label: "AVAILABILITY", value: "Open for Editorial, Commercial & Lookbook" },
        { label: "FOCUS", value: "Self-Portrait · Editorial · Commercial" }
      ]
    },

    measurements: {
      title: "MEASUREMENTS",
      photo: "assets/images/sections/measurements.jpeg",
      alt: "Tanishka measurements portrait",
      width: 800,
      height: 1000,
      rows: [
        { label: "HEIGHT", value: "4'11\"" },
        { label: "BUST / WAIST / CHEST", value: "27\" / 26\" / 30\"" },
        { label: "SHOE SIZE", value: "4 (varies by brand)" },
        { label: "HAIR / EYES", value: "Black Hair · Brown Eyes" }
      ]
    },

    contact: {
      title: "CONTACT",
      photo: "assets/images/sections/contact.jpeg",
      alt: "Tanishka contact portrait",
      width: 800,
      height: 1000,
      rows: [
        {
          label: "EMAIL",
          value: "tanishka.anwekar2026@gmail.com",
          href: "mailto:tanishka.anwekar2026@gmail.com"
        },
        {
          label: "INSTAGRAM",
          value: "@iam.tanishka17",
          href: "https://instagram.com/iam.tanishka17"
        },
        { label: "TIME ZONE", value: "IST (UTC+5:30) · India" },
        { label: "RATES", value: "Available on request" }
      ]
    }
  },

  /* ---- BOOKING FORM ---- */
  booking: {
    formUrl: "https://forms.gle/M2TdCw6z4NRjNxEXA",
    recipientEmail: "tanishka.anwekar2026@gmail.com",
    shootTypes: ["Editorial", "Commercial", "Lookbook", "Campaign", "Other"],
    confirmationMessage: "Thank you — your email client has been opened with your booking request. I will respond within 24–48 hours."
  },

  /* ---- GALLERY PAGE CATALOGUE (gallery.html) ----
   * Add as many photos as you want here (12, 24, 50+).
   * Both gallery.html AND the 4-image scroll section pull from this list!
   * Keep width & height accurate to avoid layout shift.
   */
  gallery: {
    categories: ["All", "Editorial", "Studio", "Monochrome"],
    items: [
      { src: "assets/images/gallery/g1.jpg", alt: "Editorial self-portrait 01", width: 800, height: 1000, category: "Editorial" },
      { src: "assets/images/gallery/g2.jpg", alt: "Studio self-portrait 02", width: 800, height: 1200, category: "Studio" },
      { src: "assets/images/gallery/g3.jpg", alt: "Monochrome self-portrait 03", width: 800, height: 850, category: "Monochrome" },
      { src: "assets/images/gallery/g4.jpg", alt: "Editorial self-portrait 04", width: 800, height: 1100, category: "Editorial" },
      { src: "assets/images/gallery/g5.jpg", alt: "Studio self-portrait 05", width: 800, height: 950, category: "Studio" },
      { src: "assets/images/gallery/g6.jpg", alt: "Monochrome self-portrait 06", width: 800, height: 1250, category: "Monochrome" },
      { src: "assets/images/gallery/g7.jpg", alt: "Editorial self-portrait 07", width: 800, height: 900, category: "Editorial" },
      { src: "assets/images/gallery/g8.jpg", alt: "Studio self-portrait 08", width: 800, height: 1050, category: "Studio" },
      { src: "assets/images/gallery/g9.jpg", alt: "Monochrome self-portrait 09", width: 800, height: 1150, category: "Monochrome" },
      { src: "assets/images/gallery/g10.jpg", alt: "Editorial self-portrait 10", width: 800, height: 880, category: "Editorial" },
      { src: "assets/images/gallery/g11.jpg", alt: "Studio self-portrait 11", width: 800, height: 1080, category: "Studio" },
      { src: "assets/images/gallery/g12.jpg", alt: "Monochrome self-portrait 12", width: 800, height: 980, category: "Monochrome" },
      { src: "assets/images/gallery/g13.jpg", alt: "Editorial self-portrait 13", width: 800, height: 1000, category: "Editorial" },
      { src: "assets/images/gallery/g14.jpg", alt: "Studio self-portrait 14", width: 800, height: 1200, category: "Studio" },
      { src: "assets/images/gallery/g15.jpg", alt: "Monochrome self-portrait 15", width: 800, height: 950, category: "Monochrome" },
      { src: "assets/images/gallery/g16.jpg", alt: "Editorial self-portrait 16", width: 800, height: 1100, category: "Editorial" },
      { src: "assets/images/gallery/g17.jpg", alt: "Studio self-portrait 17", width: 800, height: 1000, category: "Studio" },
      { src: "assets/images/gallery/g18.jpg", alt: "Monochrome self-portrait 18", width: 800, height: 1200, category: "Monochrome" },
      { src: "assets/images/gallery/g19.jpg", alt: "Editorial self-portrait 19", width: 800, height: 950, category: "Editorial" },
      { src: "assets/images/gallery/g20.jpg", alt: "Studio self-portrait 20", width: 800, height: 1100, category: "Studio" },
      { src: "assets/images/gallery/g21.jpg", alt: "Monochrome self-portrait 21", width: 800, height: 1000, category: "Monochrome" },
      { src: "assets/images/gallery/g22.jpg", alt: "Editorial self-portrait 22", width: 800, height: 1150, category: "Editorial" },
      { src: "assets/images/gallery/g23.jpg", alt: "Studio self-portrait 23", width: 800, height: 1000, category: "Studio" }
    ]
  }
};
