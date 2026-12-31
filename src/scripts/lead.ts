// The lead reader behind the home page demo. It is plain pattern matching that
// runs in the visitor's browser: no AI call, and nothing typed leaves the page.

export type Lang = "en" | "es";
export type Field = "name" | "phone" | "service" | "city" | "when";

export interface Lead {
  lang: Lang;
  name?: string;
  phone?: string;
  service?: { en: string; es: string };
  city?: string;
  when?: { en: string; es: string };
  missing: Field[];
}

const fold = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

const SERVICES: [RegExp, { en: string; es: string }][] = [
  [/\b(a\/?c|hvac|air condition\w*|cooling|aire|frio)\b/, { en: "AC repair", es: "reparación de aire" }],
  [/\b(roof\w*|shingles?|techos?|tejas?)\b/, { en: "Roofing", es: "techo" }],
  [/\b(plumb\w*|pipes?|faucet|toilet|sink|drain|plomer\w*|tuberias?|grifo|inodoro)\b/, { en: "Plumbing", es: "plomería" }],
  [/\b(electric\w*|outlets?|breaker|wiring|enchufes?|cableado)\b/, { en: "Electrical", es: "electricidad" }],
  [/\b(paint\w*|pint(ar|ura|or|en)\w*)\b/, { en: "Painting", es: "pintura" }],
  [/\b(clean\w*|limpi\w*)\b/, { en: "Cleaning", es: "limpieza" }],
  [/\b(websites?|web ?page|apps?|crm|software|pagina web|sitio web)\b/, { en: "Software", es: "software" }],
];

const CITIES = [
  "Miami Beach", "Miami Gardens", "Miami Lakes", "Coral Gables", "Fort Lauderdale", "Key West",
  "West Palm Beach", "Hialeah", "Doral", "Kendall", "Homestead", "Hollywood", "Brickell",
  "Wynwood", "Aventura", "Westchester", "Tampa", "Orlando", "Miami",
];

const WHEN: [RegExp, { en: string; es: string }][] = [
  [/\b(urgent\w*|asap|emergency|right away|emergencia|cuanto antes)\b/, { en: "Urgent", es: "urgente" }],
  [/\b(today|tonight|hoy)\b/, { en: "Today", es: "hoy" }],
  [/\b(tomorrow|(?<!la )(?<!por la )manana)\b/, { en: "Tomorrow", es: "mañana" }],
  [/\b(this week|esta semana)\b/, { en: "This week", es: "esta semana" }],
  [/\b(next week|proxima semana|semana que viene)\b/, { en: "Next week", es: "la próxima semana" }],
  [/\b(monday|lunes)\b/, { en: "Monday", es: "el lunes" }],
  [/\b(tuesday|martes)\b/, { en: "Tuesday", es: "el martes" }],
  [/\b(wednesday|miercoles)\b/, { en: "Wednesday", es: "el miércoles" }],
  [/\b(thursday|jueves)\b/, { en: "Thursday", es: "el jueves" }],
  [/\b(friday|viernes)\b/, { en: "Friday", es: "el viernes" }],
  [/\b(saturday|sabado)\b/, { en: "Saturday", es: "el sábado" }],
  [/\b(sunday|domingo)\b/, { en: "Sunday", es: "el domingo" }],
];

const SPANISH = /\b(hola|soy|llamo|necesito|quiero|tengo|esta|estoy|para|por|gracias|puede\w*|cuanto|buenas|buenos|mi|el|la|los|una|se|me|en|que|es)\b/g;
const ENGLISH = /\b(hi|hey|hello|my|the|is|i|you|do|can|need|want|have|please|thanks|how|much|and|in|for|it|to|a)\b/g;

const NAME =
  /(?:[Mm]y name is|[Mm]y name's|[Tt]his is|[Ii]['’]?m|[Ii] am|[Mm]e llamo|[Ss]oy|[Mm]i nombre es)\s+(\p{Lu}[\p{L}'’-]+(?:\s+\p{Lu}[\p{L}'’-]+){0,2})/u;

const PHONE = /(?<!\d)(?:\+?1[\s.-]?)?\(?(\d{3})\)?[\s.-]?(\d{3})[\s.-]?(\d{4})(?!\d)/;

export function readLead(message: string): Lead {
  const text = fold(message);
  const es = text.match(SPANISH)?.length ?? 0;
  const en = text.match(ENGLISH)?.length ?? 0;
  const phone = message.match(PHONE);

  const found = {
    name: message.match(NAME)?.[1],
    phone: phone ? `(${phone[1]}) ${phone[2]}-${phone[3]}` : undefined,
    service: SERVICES.find(([re]) => re.test(text))?.[1],
    city: CITIES.find((c) => new RegExp(`\\b${fold(c)}\\b`).test(text)),
    when: WHEN.find(([re]) => re.test(text))?.[1],
  };
  const order: Field[] = ["name", "phone", "service", "city", "when"];
  return { lang: es > en ? "es" : "en", ...found, missing: order.filter((f) => !found[f]) };
}

const ASK: Record<Lang, Record<Field, string>> = {
  en: {
    name: "your name",
    phone: "the best phone number to reach you",
    service: "what you need help with",
    city: "the city where the job is",
    when: "what day works for you",
  },
  es: {
    name: "su nombre",
    phone: "el mejor número para llamarle",
    service: "en qué necesita ayuda",
    city: "la ciudad donde es el trabajo",
    when: "qué día le conviene",
  },
};

export function draftReply(lead: Lead, lang: Lang): string {
  const first = lead.name?.split(" ")[0];
  const asks = lead.missing.map((f) => ASK[lang][f]);
  const list = new Intl.ListFormat(lang, { type: "conjunction" }).format(asks);
  if (lang === "es") {
    const hi = first ? `Hola ${first}, gracias por escribirnos.` : "Hola, gracias por escribirnos.";
    return asks.length
      ? `${hi} Para preparar su visita, ¿nos puede decir ${list}?`
      : `${hi} Ya tenemos todo lo necesario. Le llamaremos al ${lead.phone} para confirmar la visita.`;
  }
  const hi = first ? `Hi ${first}, thanks for reaching out.` : "Hi, thanks for reaching out.";
  return asks.length
    ? `${hi} To get your visit ready, could you tell us ${list}?`
    : `${hi} We have everything we need. We'll call you at ${lead.phone} to confirm the visit.`;
}
