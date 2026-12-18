import schedule from "./singles.json";
import type { Locale } from "../i18n";

// Edit dates, times and prices for both languages in singles.json.
// Use ISO dates, e.g. "dates": ["2027-04-02", "2027-04-09"] for two Fridays.
// An empty list means the next date is still to be announced.
export const editions = ["vrijmibo", "ontbijt"] as const;
type Edition = (typeof editions)[number];

export function getEdition(id: Edition, locale: Locale) {
  const entry = schedule[id];
  const { dates, time, price } = entry;
  const themes: Record<string, string> = "themes" in entry ? entry.themes : {};
  const format = new Intl.DateTimeFormat(locale === "nl" ? "nl-NL" : "en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
  const upcoming = [...new Set<string>(dates)].sort().map((iso) => {
    const date = new Date(iso + "T00:00:00Z");
    if (Number.isNaN(+date) || date.toISOString().slice(0, 10) !== iso ||
        date.getUTCDay() !== (id === "vrijmibo" ? 5 : 0)) {
      throw new Error(`Invalid date or weekday for ${id}: ${iso}`);
    }
    return { iso, label: format.format(date), theme: themes[iso] };
  });
  return { time, price, dates: upcoming };
}

export const copy = {
  nl: {
    headline: "Minder swipen, meer schetsen.",
    description: "Ontmoet andere singles van 25 tot 40 in ons Amsterdamse atelier. Kom tekenen en schilderen bij de vrijmibo of schuif aan voor het zondagsontbijt.",
    age: "25–40 jaar",
    alt: "Twee geschilderde gezichten in geel en koraalrood, naar elkaar toe gekeerd",
    lead: "Ben je ook zo moe van je telefoon, van werken achter een scherm en van de haast van alledag?",
    intro: "Als je iemand natekent, neem je de tijd om echt goed te kijken. Dan zie je bijvoorbeeld hoe iemand al met de ogen lacht voordat de mond meedoet. Zo leer je elkaar kennen door wat je elkaar vertelt én door wat je opmerkt.",
    experience: "Ervaring met tekenen en daten is niet vereist!",
    jump: "Bekijk de agenda",
    agenda: "Agenda",
    tba: "Datum volgt",
    ask: "Vraag naar de volgende datum",
    info: "Stel een vraag",
    message: "Hoi Marie en Mette! Ik heb een vraag over “Minder swipen, meer schetsen” ({event}).",
    perPerson: "per persoon",
    drinks: "Drankjes betaal je apart voor een zacht prijsje.",
    vrijmibo: {
      title: "Vrijmibo",
      alt: "Handen met pastelkrijt bij een kleurrijk portret",
      text: "Loop na je werk binnen en schuif aan. Blijf een halfuurtje of schilder door tot elf uur. Wij zorgen voor de borrelhapjes. Voor je avondeten zorg je zelf.",
      materials: "De bijdrage is voor de materialen.",
    },
    ontbijt: {
      title: "Zondagsontbijt",
      alt: "Roze kom met yoghurt, granola, frambozen en blauwe bessen op een gedekte houten tafel",
      text: "Met koffie en zelfgemaakte muesli beginnen we rustig aan de zondag. Teken je overbuur, of richt je op iets anders dat stiller zit, zoals je koffiekopje.",
    },
    visit: "Kom je langs?",
    practical: "Kom gerust in je eentje of neem een andere single mee. Wij leggen de materialen klaar. We spreken Nederlands en Engels.",
    door: "App ons als je voor de deur staat, dan halen we je op. Zit de tafel vol? Dan sturen we je een berichtje zodra er een plek vrijkomt.",
    contact: "App ons",
  },
  en: {
    headline: "Less swiping, more sketching.",
    description: "Meet other singles aged 25 to 40 at our Amsterdam art studio. Drop in for Friday drinks or Sunday breakfast and spend some time drawing and painting together.",
    age: "Ages 25–40",
    alt: "Two faces painted in yellow and coral red, turned towards each other",
    lead: "Tired of your phone, long days at the computer and the constant rush of everyday life?",
    intro: "When you draw someone, you take the time to really look at them. You might notice a smile starting in their eyes before it reaches their lips. You get to know each other through the things you say and the little things you notice.",
    experience: "No drawing or dating experience required!",
    jump: "See what’s on",
    agenda: "What’s on",
    tba: "Date to be announced",
    ask: "Ask about the next date",
    info: "Ask a question",
    message: "Hi Marie and Mette! I have a question about “Less swiping, more sketching” ({event}).",
    perPerson: "per person",
    drinks: "Drinks are sold separately at low prices.",
    vrijmibo: {
      title: "Friday drinks",
      alt: "Hands holding a pastel beside a colourful portrait",
      text: "Drop in after work and pull up a chair. Stay for half an hour or keep painting until eleven. We’ll put out some snacks, so make your own plans for dinner.",
      materials: "The fee covers art materials.",
    },
    ontbijt: {
      title: "Sunday breakfast",
      alt: "Pink bowl of yoghurt, granola, raspberries and blueberries on a wooden breakfast table",
      text: "Ease into Sunday with coffee and a bowl of homemade muesli. Sketch the person across the table, or turn your attention to something that’s better at sitting still, like your coffee cup.",
    },
    visit: "Joining us?",
    practical: "New to Amsterdam? Come on your own or bring a single friend. We speak English and Dutch. We’ll have all the materials ready.",
    door: "Send us a WhatsApp message when you’re outside and we’ll come down to meet you. If the table’s full, we’ll text you as soon as a seat opens up.",
    contact: "Message us",
  },
};
