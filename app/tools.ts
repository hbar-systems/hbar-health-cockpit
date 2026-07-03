/**
 * The tool directory shown on the cockpit. One entry per brain-app in the
 * hbar.health suite, with plain-language copy in German (for the doctor) and
 * English (so the operator can read it too), a status, and which audience it
 * leads with. Keep this in sync with hbar.world/systems/hbar.health/APPS.md.
 */

export type ToolStatus = "available" | "planned";
export type Audience = "hausarzt" | "facharzt" | "all";

export interface Tool {
  id: string;
  /** The tab label the doctor clicks in the brain to open this tool. */
  tabLabel: string;
  status: ToolStatus;
  audience: Audience;
  de: { name: string; desc: string };
  en: { name: string; desc: string };
  /** Short validation tag, e.g. from the doctor interviews. */
  tagDe?: string;
  tagEn?: string;
}

export const TOOLS: Tool[] = [
  {
    id: "eingangspost",
    tabLabel: "Eingangspost",
    status: "available",
    audience: "hausarzt",
    de: {
      name: "Eingangspost",
      desc: "Liest eingehende Briefe und Entlassbriefe und zeigt Ihnen nur die Auffälligkeiten und die Therapieempfehlung als Stichpunkte — dem richtigen Patienten zugeordnet.",
    },
    en: {
      name: "Incoming mail",
      desc: "Reads incoming and discharge letters and shows you only the notable findings and the treatment recommendation as bullet points — filed to the right patient.",
    },
    tagDe: "Von beiden Hausärzten gewünscht",
    tagEn: "Requested by both GPs",
  },
  {
    id: "recall",
    tabLabel: "Recall",
    status: "available",
    audience: "hausarzt",
    de: {
      name: "Recall",
      desc: "Tragen Sie eine Vorsorge-Ziffer, Impfung oder DMP-Leistung ein — das System setzt automatisch den nächsten Recall-Termin. Sie vergessen keine Vorsorge und keine Auffrischung mehr.",
    },
    en: {
      name: "Recall",
      desc: "Enter a check-up code, vaccination, or DMP service — the system automatically sets the next recall date. You never miss a check-up or booster again.",
    },
    tagDe: "Sofort-Kauf laut beiden Hausärzten",
    tagEn: "Instant buy per both GPs",
  },
  {
    id: "arztbrief",
    tabLabel: "Praxis-Tools",
    status: "available",
    audience: "facharzt",
    de: {
      name: "Arztbrief-Entwurf",
      desc: "Aus Ihren Stichpunkten entsteht ein fertiger Briefentwurf in formellem Deutsch — klar als ENTWURF gekennzeichnet, den Sie nur noch prüfen und freigeben. Besonders für Fachärzte.",
    },
    en: {
      name: "Doctor's letter draft",
      desc: "Your bullet points become a finished letter draft in formal German — clearly marked as DRAFT for you to review and sign off. Especially for specialists.",
    },
    tagDe: "Für Fachärzte (ein Brief pro Patient)",
    tagEn: "For specialists (one letter per patient)",
  },
  {
    id: "medikationsabgleich",
    tabLabel: "Medikationsabgleich",
    status: "planned",
    audience: "hausarzt",
    de: {
      name: "Medikationsabgleich",
      desc: "Vergleicht den Medikationsplan aus dem Krankenhaus mit Ihrer Praxisliste und zeigt, was sich geändert hat — Handelsname und Wirkstoff werden dabei sauber unterschieden.",
    },
    en: {
      name: "Medication reconciliation",
      desc: "Compares the hospital's medication plan against your practice list and shows what changed — cleanly distinguishing brand name from active ingredient.",
    },
    tagDe: "Sofort-Kauf; Patientensicherheit",
    tagEn: "Instant buy; patient safety",
  },
  {
    id: "abrechnung",
    tabLabel: "Abrechnung",
    status: "planned",
    audience: "hausarzt",
    de: {
      name: "Abrechnungs-Hilfe",
      desc: "Erinnert an vergessene Abrechnungsziffern, die Ihnen ohnehin zustehen. Sie verlieren keine Leistungen mehr, die Sie erbracht, aber nicht eingetragen haben.",
    },
    en: {
      name: "Billing helper",
      desc: "Reminds you of forgotten billing codes you're already entitled to. You stop losing services you performed but didn't record.",
    },
    tagDe: "Höchster wirtschaftlicher Wert",
    tagEn: "Highest stated economic value",
  },
  {
    id: "case1",
    tabLabel: "CASE 1",
    status: "planned",
    audience: "all",
    de: {
      name: "CASE 1 — Lernwerkzeug",
      desc: "Ein anschauliches Beispiel für klinisches Denken an synthetischen Lehrfällen (Erreger → Therapie). Ausdrücklich ein Lernwerkzeug — nicht für die Patientenversorgung.",
    },
    en: {
      name: "CASE 1 — teaching tool",
      desc: "An illustrative example of clinical reasoning on synthetic teaching cases (pathogen → therapy). Explicitly a learning tool — not for patient care.",
    },
    tagDe: "Zur Inspiration",
    tagEn: "Inspiration only",
  },
];
