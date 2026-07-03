/**
 * hbar.health — Praxis-Cockpit
 *
 * The front door of the practice AI. A single static screen: the sovereignty
 * promise, a one-paragraph intro, and a directory card for every tool in the
 * suite with plain-language copy and its status. German-first with a DE/EN
 * toggle (so the operator can read it), plus a Hausarzt/Facharzt filter that
 * mirrors the pitch's audience segmentation. No model call, no data — pure
 * orientation, so it never fails in a live demo.
 */

import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { type Theme, type ThemeColors, getStoredTheme, storeTheme, colors } from "./theme";
import { type Lang, type Strings, getStoredLang, storeLang, t } from "./i18n";
import { TOOLS, type Tool, type Audience } from "./tools";
import "./styles.css";

// ---------------------------------------------------------------------------
// Small UI atoms
// ---------------------------------------------------------------------------

function pill(c: ThemeColors, active: boolean): React.CSSProperties {
  return {
    padding: "0.3rem 0.7rem",
    fontSize: "0.78rem",
    fontWeight: 600,
    border: `1px solid ${active ? c.brand : c.border}`,
    borderRadius: 999,
    background: active ? c.brand : "transparent",
    color: active ? "#fff" : c.muted,
    cursor: "pointer",
  };
}

function StatusBadge({ c, s, tool }: { c: ThemeColors; s: Strings; tool: Tool }) {
  const available = tool.status === "available";
  return (
    <span
      style={{
        fontSize: "0.7rem",
        fontWeight: 700,
        letterSpacing: "0.03em",
        textTransform: "uppercase",
        color: available ? c.okText : c.soonText,
        background: available ? c.okBg : c.soonBg,
        borderRadius: 4,
        padding: "0.15rem 0.45rem",
        whiteSpace: "nowrap",
      }}
    >
      {available ? s.available : s.planned}
    </span>
  );
}

function ToolCard({ c, s, lang, tool }: { c: ThemeColors; s: Strings; lang: Lang; tool: Tool }) {
  const copy = lang === "en" ? tool.en : tool.de;
  const tag = lang === "en" ? tool.tagEn : tool.tagDe;
  const available = tool.status === "available";
  return (
    <div
      style={{
        background: c.card,
        border: `1px solid ${c.border}`,
        borderRadius: 12,
        padding: "1.1rem 1.2rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
        opacity: available ? 1 : 0.85,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.75rem" }}>
        <h3 style={{ margin: 0, fontSize: "1.05rem", fontWeight: 700, color: c.text }}>{copy.name}</h3>
        <StatusBadge c={c} s={s} tool={tool} />
      </div>
      <p style={{ margin: 0, fontSize: "0.9rem", lineHeight: 1.55, color: c.muted }}>{copy.desc}</p>
      {tag && (
        <span style={{ fontSize: "0.78rem", fontWeight: 600, color: c.brand }}>{tag}</span>
      )}
      {available && (
        <span style={{ fontSize: "0.8rem", color: c.text, marginTop: "0.15rem" }}>
          {s.openHint(tool.tabLabel)}
        </span>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// App
// ---------------------------------------------------------------------------

type Filter = "all" | "hausarzt" | "facharzt";

function matchesFilter(tool: Tool, filter: Filter): boolean {
  if (filter === "all") return true;
  const a: Audience = tool.audience;
  return a === "all" || a === filter;
}

function App() {
  const [lang, setLang] = useState<Lang>(getStoredLang);
  const [theme, setTheme] = useState<Theme>(getStoredTheme);
  const [filter, setFilter] = useState<Filter>("all");

  const s = t(lang);
  const c = colors(theme);

  const toggleLang = () => {
    const next: Lang = lang === "de" ? "en" : "de";
    setLang(next);
    storeLang(next);
  };
  const toggleTheme = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    setTheme(next);
    storeTheme(next);
  };

  // Available tools first, then planned; within each keep declaration order.
  const tools = useMemo(() => {
    return TOOLS.filter((tool) => matchesFilter(tool, filter)).sort((a, b) => {
      if (a.status !== b.status) return a.status === "available" ? -1 : 1;
      return 0;
    });
  }, [filter]);

  return (
    <div style={{ minHeight: "100vh", background: c.bg, color: c.text, padding: "0 1rem" }}>
      <div style={{ maxWidth: 760, margin: "0 auto", paddingTop: "1rem", paddingBottom: "3rem" }}>
        {/* Nav */}
        <nav
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0.7rem 0",
            borderBottom: `1px solid ${c.navBorder}`,
            marginBottom: "1.75rem",
            gap: "0.75rem",
            flexWrap: "wrap",
          }}
        >
          <span style={{ fontSize: "0.95rem", fontWeight: 800, color: c.brand, letterSpacing: "0.04em" }}>
            {s.brand}
          </span>
          <div style={{ display: "flex", gap: "0.4rem" }}>
            <button type="button" onClick={toggleLang} style={pill(c, false)}>
              {lang === "de" ? "DE → EN" : "EN → DE"}
            </button>
            <button type="button" onClick={toggleTheme} style={pill(c, false)}>
              {theme === "light" ? "☀ → ☾" : "☾ → ☀"}
            </button>
          </div>
        </nav>

        {/* Hero */}
        <header style={{ marginBottom: "2rem" }}>
          <h1 style={{ fontSize: "1.6rem", fontWeight: 800, lineHeight: 1.25, margin: "0 0 0.75rem 0", color: c.text }}>
            {s.tagline}
          </h1>
          <p style={{ fontSize: "1rem", lineHeight: 1.6, color: c.muted, margin: 0 }}>{s.intro}</p>
        </header>

        {/* Filter */}
        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.25rem", flexWrap: "wrap" }}>
          <button type="button" onClick={() => setFilter("all")} style={pill(c, filter === "all")}>
            {s.filterAll}
          </button>
          <button type="button" onClick={() => setFilter("hausarzt")} style={pill(c, filter === "hausarzt")}>
            {s.filterHausarzt}
          </button>
          <button type="button" onClick={() => setFilter("facharzt")} style={pill(c, filter === "facharzt")}>
            {s.filterFacharzt}
          </button>
        </div>

        {/* Tool directory */}
        <h2 style={{ fontSize: "0.82rem", textTransform: "uppercase", letterSpacing: "0.06em", color: c.muted, margin: "0 0 0.9rem 0" }}>
          {s.toolsHeading}
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "0.9rem",
          }}
        >
          {tools.map((tool) => (
            <ToolCard key={tool.id} c={c} s={s} lang={lang} tool={tool} />
          ))}
        </div>

        {/* Sovereignty callout */}
        <div
          style={{
            marginTop: "2rem",
            background: c.card,
            border: `1px solid ${c.border}`,
            borderLeft: `4px solid ${c.brand}`,
            borderRadius: 10,
            padding: "1.1rem 1.2rem",
          }}
        >
          <h3 style={{ margin: "0 0 0.4rem 0", fontSize: "0.98rem", fontWeight: 700, color: c.text }}>
            {s.sovereigntyTitle}
          </h3>
          <p style={{ margin: 0, fontSize: "0.9rem", lineHeight: 1.6, color: c.muted }}>{s.sovereigntyBody}</p>
        </div>

        {/* Disclaimer */}
        <p style={{ fontSize: "0.78rem", color: c.muted, marginTop: "1.5rem", lineHeight: 1.55 }}>{s.disclaimer}</p>
      </div>
    </div>
  );
}

const root = createRoot(document.getElementById("root")!);
root.render(<App />);
