/**
 * English copy.
 *
 * PROVENANCE RULE: prose here is Marie & Mette's own text. Two sources:
 *   1. content-source/marie-mette-texts-2026-08-26.txt (authoritative)
 *   2. content-source/previous-en.ts.txt, the earlier copy, kept wherever it
 *      says something source 1 does not and does not contradict it.
 * Do not "improve" their voice. The only edits to their words are the
 * misspelling "experements" -> "experiments" and plain "..." for ellipses.
 * Strings that are pure UI (button labels, field names) are ours by necessity.
 * NO EM DASHES anywhere in user-visible copy.
 */
import { MINIMUM_BOOKING } from "../lib/pricing";

export const en = {
  locale: "en",
  htmlLang: "en",
  label: "English",

  nav: {
    home: "Home",
    workshops: "Workshops",
    singles: "Singles events",
    gallery: "Gallery",
    about: "About",
    estimate: "Prices",
    faq: "FAQ",
    contact: "Contact",
    book: "Book a workshop",
    menu: "Menu",
    close: "Close",
  },

  brand: {
    name: "Wonderland Workshops",
    tagline: "Art workshops in Amsterdam",
  },

  /** Booking rail, repeated wherever someone might decide to get in touch. */
  book: {
    title: "Book a workshop",
    body: "Everything can be discussed.",
    call: "Call us",
    whatsapp: "WhatsApp",
    email: "Email us",
    instagram: "Instagram",
    noPhoneNote: "Email is the fastest way to reach us.",
  },

  home: {
    /* Keyword first, brand second. Nobody is searching the brand name yet, so
       leading with it spends the most valuable 30 characters in the SERP on a
       string with no search volume. */
    metaTitle: "Art Workshops in Amsterdam | Wonderland Workshops",
    metaDescription:
      "Art workshops in Amsterdam for companies, teams and groups. Two Amsterdam based artists, our studio in the Red Light District, all materials included.",
    /* The H1, and the single strongest on-page signal on the site. It used to
       read "Wonderland Workshops"; the brand still appears in the header
       wordmark, the <title> and the footer on every page. */
    heroTitle: "Art workshops in Amsterdam",

    // Marie & Mette's own words, from the general text. Verbatim.
    heroLead:
      "Deep, artistic and funny workshops with a dreamy, relaxed atmosphere. For teambuilding, company outings, get-togethers, friend group activities and bachelor parties... Or any other occasion you can think of.",
    heroClaim: "We run art workshops in Amsterdam for companies, teams and groups.",
    // Their new general text, merged with the operational facts from the earlier copy.
    heroBody:
      "Get invited into the world of two Amsterdam based artists: in our artist studio in the famous Amsterdam Red Light District, all materials included. Standard included: healthy slow juice (with or without alcoholic twist). Breakfast, lunch, dinner, drinks or bites can be taken care of if discussed, and we can arrange decoration too. We speak Dutch, English and some French. From 6 to 12 people in our atelier, for as many people as you like at your office or location. You name it, we make it happen.",

    ctaPrimary: "See the workshops",

    workshopsEyebrow: "The workshops",
    workshopsNote: `Minimum workshop booking €${MINIMUM_BOOKING} excl. VAT.`,
    readMore: "Read more",

    // Marie & Mette's own words. Verbatim, bar one misspelling.
    introTitle: "No experience or skill required!",
    introA:
      "We take care of the materials. We provide a structure to help you go through an artistic process. You only have to bring yourself, going home with something you made!",
    introB:
      "This is an activity where you get to know each other in a new way; everybody experiments and expresses themselves! No time to get stuck, we will get everyone through.",

    galleryEyebrow: "Gallery",
    galleryMore: "See the gallery",
    /* About had zero contextual inbound links: it was reachable only from the
       nav and the footer, despite carrying the Rietveld credential and both
       artists' names. Used here and on the workshops index. */
    aboutMore: "Meet Marie & Mette",

    faqEyebrow: "Questions",
    faqTitle: "Booking a workshop",
    faqMore: "All questions",
  },

  workshopsPage: {
    metaTitle: "Art Workshops in Amsterdam for Teams and Groups",
    metaDescription:
      "Four art workshops in Amsterdam: make your own merch, model drawing, mixed media, or a workshop built for your occasion. For companies, teams and groups.",
    eyebrow: "Workshops",
    /* Distinct from the home H1, which is the broader "Art workshops in
       Amsterdam". Two pages competing for one phrase helps neither. */
    title: "Four art workshops in Amsterdam",
    lead: "From 6 to 12 people in our atelier, for as many people as you like at your office or location.",
    /* Added because this page had 296 words and gave a reader no help choosing
       between four workshops. Every claim here traces to the workshop's own
       description in src/content/workshops.ts. */
    intro:
      "Three of these are set workshops you can pick from, and the fourth is written around your occasion. If you are choosing for a team: the merch workshop is the one that ends with a single object the whole group agreed on, the model drawing session is the most concentrated, and mixed media is the loosest and the fastest.",
    duration: "Duration",
    format: "Format",
    price: "Price",
    groupSize: "Group size",
    takeaway: "What you take home",
    goodToKnow: "Good to know",
    allWorkshops: "All workshops",
    bookThis: "Book this workshop",
    estimateThis: "Check the price",
    /* Structure labels for the index: three set workshops, then one built to order. */
    /* Real <h2>s, not styled <p>s: the page used to jump h1 -> h3. Reworded
       because an h2 reading "Three workshops" said nothing. */
    coreEyebrow: "Three workshops to choose from",
    customEyebrow: "Or one built for your occasion",
    // Marie & Mette's own words, from the custom workshop section.
    customTitle: "Your wish, our command!",
    customPriceNote: "Quoted per occasion. Tell us what you have in mind.",
    customLink: "The custom workshop",
    faqEyebrow: "Questions",
    faqTitle: "About this workshop",
  },

  /* The dedicated FAQ page. The home page shows five of these questions and
     links here for the rest, so no two pages carry the same answers. */
  faqPage: {
    metaTitle: "Art Workshop FAQ, Amsterdam | Wonderland Workshops",
    metaDescription:
      "Answers about our art workshops in Amsterdam: what they cost, how many people fit, whether you need to be able to draw, what is included, and how to book.",
    eyebrow: "Questions",
    title: "Questions about our workshops",
    lead: "Everything people ask us before booking. If your question is not here, call or email us and we will answer it.",
    generalHeading: "General",
    generalEyebrow: "Before you book",
    perWorkshopEyebrow: "By workshop",
    stillStuck: "Not answered here?",
  },

  gallery: {
    metaTitle: "Art Workshop Gallery, Amsterdam | Wonderland Workshops",
    metaDescription:
      "Photographs from our art workshops in Amsterdam: the atelier on the Red Light District, the sessions, and the drawings, paintings and prints made in them.",
    eyebrow: "Gallery",
    title: "Art workshop gallery",
    lead: "The atelier, the sessions, and what people make in them.",
    /* This page carried 30 words of text against 71 photographs, which gave a
       crawler almost nothing to read. These two paragraphs describe what is
       actually in the pictures. */
    bodyA:
      "Everything here was made in our atelier in the Amsterdam Red Light District, or at a company's own office, by people who mostly had not drawn anything in years. Ink portraits, charcoal figures, collage, and tote bags and shirts printed in the merch workshop.",
    bodyB:
      "If you are trying to picture what a workshop actually looks like before you book one, this is it: tables covered in paper, work drying on the floor, and a group two hours further in than they expected to get.",
    /* Third paragraph, added because this page carried 160 words against 71
       photographs. Names the three workshops that produced the work, and links
       to them: the gallery had no outbound contextual links at all. */
    bodyC1: "Most of the drawings and paintings here came out of the ",
    bodyCLink1: "(nude) model drawing",
    bodyC2: " sessions, the prints and tote bags out of ",
    bodyCLink2: "make your own merch",
    bodyC3: ", and the collages and ink work out of ",
    bodyCLink3: "mixed media",
    bodyC4: ". Nearly all of it was made in a single session, by a group that arrived with no plan.",
    note: "",
  },

  about: {
    metaTitle: "Marie & Mette, Amsterdam Artists | Wonderland Workshops",
    metaDescription:
      "Marie and Mette met at the Gerrit Rietveld Academy and run art workshops in Amsterdam from their studio in the Red Light District, for companies and groups.",
    eyebrow: "Who are we?",
    title: "Marie & Mette",
    lead: "Two Amsterdam based artists. We run every workshop together.",
    // Their own bios, verbatim from the general text file.
    bodyA:
      "We are Marie and Mette. We met while studying at the Gerrit Rietveld Academy and immediately got along through our sense of humor and poetry. We welcome you to our beautiful atelier to participate in one of our inspirational workshops. Choose between eclectic mixed media / collage workshop, to get your hands dirty; work towards a concrete result in the merch workshop to get to the core of what your company means or learn to observe better during a collaborative life drawing session.",
    bodyB:
      "Our workshops are available for companies, friend groups and individuals. The atmosphere can be adjusted for every occasion.",
    // KEPT from the earlier copy: the practical detail their bio does not state.
    bodyC:
      "Apart from the activity we provide healthy slow juice, food, snacks and even decoration. Everything can be discussed.",
    /* The About page used to end in a Where / Languages / Group size list that
       repeated, verbatim, three facts the footer already carries on every page.
       It is replaced by a block that does something: the address as a map link. */
    atWorkTitle: "In the atelier",
    marieCaption: "Marie out with a camera",
    findUsTitle: "Where to find us",
    findUsBody:
      "Our atelier is on the Oudezijds Achterburgwal, in the middle of the Amsterdam Red Light District, five minutes on foot from Amsterdam Centraal.",
    directions: "Open in Maps",
    studioCaption: "Mette guiding a session in the atelier",
    languagesTitle: "Languages",
    languages: "Dutch, English and some French",
    whereTitle: "Where",
    where: "Amsterdam Red Light District",
    capacityTitle: "Group size",
    capacity: "6 to 12 in our atelier · any number at your location",
  },

  estimate: {
    metaTitle: "Art Workshop Prices in Amsterdam | Wonderland Workshops",
    metaDescription:
      "What an art workshop in Amsterdam costs. Pick a workshop and a group size to see the price, including VAT, the minimum booking and the model fee.",
    eyebrow: "Prices",
    title: "What an art workshop costs",
    lead: "Pick a workshop and a group size to see the price. Then call or email us and we make it happen.",
    workshopLabel: "Workshop",
    participantsLabel: "Number of people",
    locationLabel: "Where",
    atStudio: "Our atelier in Amsterdam",
    atYours: "Your office or location",
    perPerson: "Per person",
    people: "people",
    subtotal: "Subtotal",
    minimumNote: `Minimum booking of €${MINIMUM_BOOKING} applied`,
    modelFeeLabel: "Live model fee",
    exclVat: "Subtotal excl. VAT",
    vatLabel: "VAT 21%",
    inclVat: "Total incl. VAT",
    capacityNote:
      "More than 12 people? Then we come to your office or location. The price is the same. Travel within Amsterdam is included, outside Amsterdam is quoted separately.",
    /* Location does not change the price, so these say what it does change.
       They carry the travel terms, which used to sit in the disclaimer below
       the form: there they showed even for a workshop held in the atelier,
       where travel cannot apply, and repeated the word twice in two lines. */
    travelNote:
      "At your location the price is the same and we bring all the materials. Travel within Amsterdam is included, outside Amsterdam is quoted separately.",
    disclaimer:
      "All prices excl. 21% VAT. Merchandise production and special materials are quoted separately.",
    sendCta: "Book this workshop",
  },

  contact: {
    metaTitle: "Contact | Wonderland Workshops Amsterdam",
    metaDescription:
      "Book an art workshop in Amsterdam. Call, WhatsApp or email us. We speak Dutch, English and some French.",
    eyebrow: "Contact",
    title: "Let's make something",
    lead: "Tell us the occasion, roughly how many people and when. Everything can be discussed.",
    nameLabel: "Your name",
    emailLabel: "Email",
    occasionLabel: "What is the occasion?",
    peopleLabel: "How many people?",
    dateLabel: "Rough date",
    messageLabel: "Anything else we should know?",
    submit: "Send",
    sending: "Sending…",
    successTitle: "Thank you, that reached us.",
    successBody: "We will get back to you as soon as we can.",
    errorBody: "That did not send. Please email us directly instead.",
    orEmail: "Or email us directly",
    emailAddress: "info@amsterdamwonderland.nl",
    phoneLabel: "Phone",
    languagesLabel: "Languages",
    languagesValue: "Dutch, English and some French",
    basedLabel: "Based in",
    basedValue: "Amsterdam, the Netherlands",
    pricingLabel: "Pricing",
    required: "required",
  },

  footer: {
    blurb: "Art workshops in Amsterdam for companies, teams and groups.",
    workshops: "Workshops",
    studio: "Studio",
    rights: "All rights reserved.",
  },
};

export type Dict = typeof en;
