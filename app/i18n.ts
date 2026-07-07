/**
 * UI chrome strings for the cockpit, DE/EN. The doctor sees German; the DE/EN
 * toggle exists mainly so the (non-German-speaking) operator can read the whole
 * surface. Tool copy itself lives in tools.ts.
 */

export type Lang = "de" | "en";

const KEY = "hbar-health-lang";

export function getStoredLang(): Lang {
  try {
    if (localStorage.getItem(KEY) === "en") return "en";
  } catch {
    // fallback
  }
  return "de";
}

export function storeLang(l: Lang): void {
  try {
    localStorage.setItem(KEY, l);
  } catch {
    // ignore
  }
}

export interface Strings {
  brand: string;
  tagline: string;
  intro: string;
  toolsHeading: string;
  available: string;
  planned: string;
  openHint: (tab: string) => string;
  audienceHausarzt: string;
  audienceFacharzt: string;
  sovereigntyTitle: string;
  sovereigntyBody: string;
  disclaimer: string;
  filterAll: string;
  filterHausarzt: string;
  filterFacharzt: string;
}

const de: Strings = {
  brand: "hbar.health",
  tagline: "Nicht OpenAI. Nicht Microsoft. Ihr Server. Ihre Daten.",
  intro:
    "Willkommen in Ihrer Praxis-KI. Jedes Werkzeug nimmt Ihnen einen Teil der Dokumentationsarbeit ab — Briefe lesen, zuordnen, Erinnerungen setzen. Sie prüfen und entscheiden; die KI schreibt nur Entwürfe.",
  toolsHeading: "Die Werkzeuge",
  available: "Verfügbar",
  planned: "In Vorbereitung",
  openHint: (tab) => `Öffnen Sie „${tab}“ in der Werkzeuge-Übersicht.`,
  audienceHausarzt: "Hausarzt",
  audienceFacharzt: "Facharzt",
  sovereigntyTitle: "Souverän — durch Architektur, nicht durch Vertrag",
  sovereigntyBody:
    "Alles läuft lokal auf Ihrem Server. Die Daten verlassen Ihre Praxis nie — nicht, weil wir es versprechen, sondern weil es technisch gar nicht vorgesehen ist.",
  disclaimer:
    "Alle Ausgaben sind unterstützende Entwürfe und ersetzen keine ärztliche Entscheidung. Keine Diagnostik.",
  filterAll: "Alle",
  filterHausarzt: "Für Hausärzte",
  filterFacharzt: "Für Fachärzte",
};

const en: Strings = {
  brand: "hbar.health",
  tagline: "Not OpenAI. Not Microsoft. Your server. Your data.",
  intro:
    "Welcome to your practice AI. Each tool takes part of the documentation work off your hands — reading letters, filing, setting reminders. You review and decide; the AI only writes drafts.",
  toolsHeading: "The tools",
  available: "Available",
  planned: "In preparation",
  openHint: (tab) => `Open “${tab}” from the Werkzeuge (Tools) list.`,
  audienceHausarzt: "GP",
  audienceFacharzt: "Specialist",
  sovereigntyTitle: "Sovereign — by architecture, not by contract",
  sovereigntyBody:
    "Everything runs locally on your server. The data never leaves your practice — not because we promise it, but because it's technically not provided for.",
  disclaimer:
    "All outputs are supporting drafts and do not replace a medical decision. No diagnostics.",
  filterAll: "All",
  filterHausarzt: "For GPs",
  filterFacharzt: "For specialists",
};

export function t(lang: Lang): Strings {
  return lang === "en" ? en : de;
}
