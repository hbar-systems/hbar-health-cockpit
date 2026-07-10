/**
 * The tool directory shown on the cockpit (Start). One entry per doctor-facing
 * brain-app in the hbar.health suite, with plain-language copy in German (for the
 * doctor) and English (so the operator can read it too), a status, and which
 * audience it leads with. Keep in sync with hbar.world/systems/hbar.health/APPS.md.
 *
 * NOTE: in this brain apps live under the "Werkzeuge" tab (not the top nav), so
 * the open-hint copy points there (see i18n.ts openHint).
 */

export type ToolStatus = "available" | "planned";
export type Audience = "hausarzt" | "facharzt" | "all";

export interface Tool {
  id: string;
  /** The card label under Werkzeuge that opens this tool. */
  tabLabel: string;
  status: ToolStatus;
  audience: Audience;
  de: { name: string; desc: string };
  en: { name: string; desc: string };
  tagDe?: string;
  tagEn?: string;
}

export const TOOLS: Tool[] = [
  {
    id: "eingangspost",
    tabLabel: "Eingangspost",
    status: "available",
    audience: "hausarzt",
    de: { name: "Eingangspost", desc: "Liest einen eingehenden Brief oder Entlassbrief — als PDF-Upload oder eingefügter Text — und erstellt eine strukturierte Zusammenfassung (Diagnosen, Therapie, Procedere). Auf Wunsch ein Antwortschreiben-Entwurf." },
    en: { name: "Incoming mail", desc: "Reads an incoming or discharge letter — PDF upload or pasted text — into a structured summary (diagnoses, therapy, next steps). Optionally drafts a reply." },
    tagDe: "Von beiden Hausärzten gewünscht",
    tagEn: "Requested by both GPs",
  },
  {
    id: "recall",
    tabLabel: "Recall",
    status: "available",
    audience: "hausarzt",
    de: { name: "Recall", desc: "Tragen Sie eine Vorsorge-Ziffer, Impfung oder DMP-Leistung ein — das System setzt automatisch den nächsten Recall-Termin." },
    en: { name: "Recall", desc: "Enter a check-up code, vaccination, or DMP service — the system automatically sets the next recall date." },
    tagDe: "Sofort-Kauf laut beiden Hausärzten",
    tagEn: "Instant buy per both GPs",
  },
  {
    id: "medikationsabgleich",
    tabLabel: "Medikationsabgleich",
    status: "available",
    audience: "hausarzt",
    de: { name: "Medikationsabgleich", desc: "Vergleicht den Krankenhaus-Medikationsplan mit Ihrer Praxisliste und zeigt, was neu, abgesetzt oder in der Dosis geändert ist — Handelsname und Wirkstoff sauber getrennt." },
    en: { name: "Medication reconciliation", desc: "Compares the hospital medication plan with your practice list — new, stopped, dose changed — cleanly separating brand name from active ingredient." },
    tagDe: "Sofort-Kauf; Patientensicherheit",
    tagEn: "Instant buy; patient safety",
  },
  {
    id: "abrechnung",
    tabLabel: "Abrechnung",
    status: "available",
    audience: "hausarzt",
    de: { name: "Abrechnungs-Hilfe", desc: "Erinnert an erbrachte, aber nicht eingetragene Abrechnungsziffern, die Ihnen zustehen. Nur Vergessenes nachtragen — keine Mehrabrechnung." },
    en: { name: "Billing helper", desc: "Reminds you of performed but unrecorded billing codes you're entitled to. Only catching up on what was forgotten — never billing more." },
    tagDe: "Höchster wirtschaftlicher Wert",
    tagEn: "Highest stated economic value",
  },
  {
    id: "verordnung",
    tabLabel: "Verordnungsfähigkeit",
    status: "available",
    audience: "hausarzt",
    de: { name: "Verordnungsfähigkeit", desc: "Hinweis, wenn ein Mittel nicht auf Kassenrezept geht, eine Genehmigung braucht oder ein Rabattvertrag greift. Schützt vor Regress. Versicherungsstatus, keine Therapieempfehlung." },
    en: { name: "Reimbursability", desc: "Flags when a drug isn't reimbursable on GKV, needs prior approval, or has a rebate contract. Protects against Regress. Insurance status, not a therapy recommendation." },
    tagDe: "Spart Geld; rechtlich sauber",
    tagEn: "Saves money; legally clean",
  },
  {
    id: "arztbrief",
    tabLabel: "Arztbrief",
    status: "available",
    audience: "facharzt",
    de: { name: "Arztbrief-Entwurf", desc: "Aus Ihren Stichpunkten entsteht ein fertiger Briefentwurf in formellem Deutsch — klar als ENTWURF gekennzeichnet, den Sie nur prüfen und freigeben. Besonders für Fachärzte." },
    en: { name: "Doctor's letter draft", desc: "Your bullet points become a finished letter draft in formal German — clearly marked as DRAFT for you to review and sign off. Especially for specialists." },
    tagDe: "Für Fachärzte (ein Brief pro Patient)",
    tagEn: "For specialists (one letter per patient)",
  },
  {
    id: "praxiswissen",
    tabLabel: "Praxis-Wissen",
    status: "available",
    audience: "all",
    de: { name: "Praxis-Wissen", desc: "Fragen an Ihre eigenen Praxis-Dokumente — QM-Handbuch, Hygieneplan, Abläufe — mit Quellenangabe. Ideal für neue Mitarbeiter, Vertretung und die Praxisbegehung." },
    en: { name: "Practice knowledge", desc: "Ask your own practice documents — QM handbook, hygiene plan, procedures — with source. Ideal for new staff, locums, and the practice inspection." },
    tagDe: "Mit Ihren eigenen Dokumenten am Tag 1",
    tagEn: "Personalized with your own docs on day 1",
  },
  {
    id: "patientenbrief",
    tabLabel: "Patientenbrief",
    status: "available",
    audience: "all",
    de: { name: "Patientenbrief", desc: "Formuliert vom Arzt freigegebene Inhalte patientenverständlich — in einfachem Deutsch oder übersetzt (Türkisch, Arabisch, Russisch, Ukrainisch, Englisch)." },
    en: { name: "Patient letter", desc: "Rewrites doctor-approved content into patient-friendly form — in plain German or translated (Turkish, Arabic, Russian, Ukrainian, English)." },
    tagDe: "Für vielsprachige Praxen",
    tagEn: "For multilingual practices",
  },
  {
    id: "case1",
    tabLabel: "CASE 1",
    status: "available",
    audience: "all",
    de: { name: "CASE 1 — Lernwerkzeug", desc: "Ein anschauliches Beispiel für klinisches Denken an synthetischen Lehrfällen (Erreger → Therapie). Ausdrücklich ein Lernwerkzeug — nicht für die Patientenversorgung." },
    en: { name: "CASE 1 — teaching tool", desc: "An illustrative example of clinical reasoning on synthetic teaching cases (pathogen → therapy). Explicitly a learning tool — not for patient care." },
    tagDe: "Zur Inspiration",
    tagEn: "Inspiration only",
  },
  {
    id: "protokoll",
    tabLabel: "Protokoll",
    status: "available",
    audience: "all",
    de: { name: "Prüfprotokoll", desc: "Praxisweites Protokoll aller KI-Anfragen — Zeitpunkt, Werkzeug, Modell und Anfrage. Serverseitig, nachvollziehbar. Für Transparenz und Datenschutz-Nachweis." },
    en: { name: "Audit log", desc: "Practice-wide log of every AI request — time, tool, model, and query. Server-side and auditable. For transparency and a data-protection trail." },
    tagDe: "Nachvollziehbarkeit (v1)",
    tagEn: "Traceability (v1)",
  },
];
