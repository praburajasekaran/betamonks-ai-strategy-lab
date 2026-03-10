import React, { useState, useEffect } from "react";

const LOGO_SRC = "data:image/png;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAUDBAQEAwUEBAQFBQUGBwwIBwcHBw8LCwkMEQ8SEhEPERETFhwXExQaFRERGCEYGh0dHx8fExciJCIeJBweHx7/2wBDAQUFBQcGBw4ICA4eFBEUHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh7/wAARCAAbAMoDASIAAhEBAxEB/8QAHAAAAgMBAQEBAAAAAAAAAAAABAUCAwYHAAEI/8QAPBAAAgEDAQQFCAgGAwAAAAAAAQIDAAQRBRIhMUEGE1FhcQcUIjJygZHBFSMzNDVSsdEkNkJTc6GCkuH/xAAVAQEBAAAAAAAAAAAAAAAAAAAAAf/EABgRAQEBAQEAAAAAAAAAAAAAAAABETFB/9oADAMBAAIRAxEAPwD8hTyxWbmCCFGddzSOMknuHKqvpG85TYHYFGP0qouJzEr7nBCl+0cs+FELZRLeSwS3KoI+GdxbwzuoqI1Cdt0iQy9zRj5VO/hiFrHP1Xm8zH7PPEduOVfZmltBmC06of3W9Mn38B7qBd2dizsWY8STk0Eakil3VBxY4FRq/T8efQZ/uL+tEESsGW6hX7KJRseIYDPicmgKNK9VYTOw3zSbK+AOSfjigqD1O9Q0wSwLPbjEmyCyj+rd+tJK1jTx29rHJKcLhRnsosZeCCWeYRRqSx5dlNb6yjtNJIGGkLDab5DuplK9rbI1ydhdveWHFqo1/wDDm9oUXCjSbE3kpLEiJfWI591O2ksLABCY4j2AZP71XoCgacpA3sxJrPTSPLK0jnLMcmicdl6CdEdE6V+TzpDeNHBLexH+GkU4kiZELeIDZxv447q49e272tw0T78bwe0VrfIzq91pPTm3MDsILiKWO5QHc0fVsxJ8MbXupL0mUfUNz9IfpQSm01bmwgliwswiXwbdzpK6MjlHUqw3EGtTaOkenQO7BVEa5J8BVWpWEd4m0MLKB6LdvcaLYr1RVGjMQozspy7xXujv3A+2flUtWBXR3U8Qqg/EVHo79wPtn5UPSCCKSeVY41LMa0FtBb6XatLKwLn1m5nuFWaXbwQWoeEiRmGS4/q7qQ6jcT3Fw3XArsnAT8tE49qF5JeS7Teig9Veymmk2sENl53OqkkbWSM7IpFWh0iaG5sBbSEFlXZZSeIoR8+lrH8j/wDQUjuXWS5lkXcrOSPDNMtbuZwoiEhCMN4HOlFCv/Z";

const HORIZONS = [
  { key: "h1", label: "Quick Wins", sub: "1–3 months" },
  { key: "h2", label: "Build Next", sub: "3–12 months" },
  { key: "h3", label: "Future Bets", sub: "12+ months" },
];

const INDUSTRIES = [
  "Manufacturing", "Healthcare & Pharma", "Financial Services / NBFC",
  "Retail & E-commerce", "Logistics & Supply Chain", "Education & EdTech",
  "Real Estate & Construction", "Professional Services", "Energy & Utilities", "Other"
];

const REVENUE_RANGES = ["₹50–100 Crore", "₹100–150 Crore", "₹150–200 Crore", "₹200+ Crore"];

const IMPACT_LABELS = { high: "High Impact", medium: "Medium Impact", low: "Opportunity" };

// SVG illustrations for each horizon
const HorizonIcon = ({ type }) => {
  if (type === "h1") return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="14" stroke="#2a2a2a" strokeWidth="1.5" fill="none" />
      <path d="M10 17L14 21L22 12" stroke="#2a2a2a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  if (type === "h2") return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="8" width="24" height="16" rx="2" stroke="#2a2a2a" strokeWidth="1.5" fill="none" />
      <path d="M10 14H22M10 18H18" stroke="#2a2a2a" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="7" cy="14" r="1" fill="#2a2a2a" />
      <circle cx="7" cy="18" r="1" fill="#2a2a2a" />
    </svg>
  );
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 4L20 12H28L22 17L24 26L16 21L8 26L10 17L4 12H12L16 4Z" stroke="#2a2a2a" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
    </svg>
  );
};

async function callAI(prompt, systemPrompt) {
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system: systemPrompt,
        messages: [{ role: "user", content: prompt }],
      }),
    });
    const data = await res.json();
    const text = data.content?.find(b => b.type === "text")?.text || "";
    return JSON.parse(text.replace(/```json|```/g, "").trim());
  } catch (e) {
    console.error("AI call failed:", e);
    return null;
  }
}

const SYS_OPPS = `You are a senior technology strategy consultant. Generate digital transformation opportunities for businesses.
Respond ONLY with valid JSON, no markdown, no preamble. The JSON must be an array of objects with these exact fields:
- "title": string (concise, 4-8 words)
- "description": string (one sentence, practical and specific)
- "impact": "high" | "medium" | "low"
- "horizon": "h1" | "h2" | "h3"
Make opportunities specific to the company's industry and description. Avoid generic advice. Think like McKinsey.`;

const SYS_BRIEF = `You are a senior technology strategy consultant creating a strategy brief.
Respond ONLY with valid JSON, no markdown, no preamble. The JSON must be an object with these fields:
- "approach": string (2-3 sentences on recommended approach, reference Build/Buy/Partner framework)
- "techStack": array of strings (specific technologies)
- "timeline": string (e.g. "8-12 weeks for MVP")
- "investment": string (range in INR lakhs)
- "risks": array of 3 strings (specific risks)
- "firstStep": string (one concrete next action)
Be specific, not generic. Reference real technologies and realistic Indian market pricing.`;

function Card({ opp, onSave, onDismiss, onMore, isSaved, isNew, moreLoading }) {
  const [anim, setAnim] = useState(isNew);
  useEffect(() => { if (isNew) { const t = setTimeout(() => setAnim(false), 450); return () => clearTimeout(t); } }, [isNew]);

  return (
    <div style={{
      background: "#fff",
      borderRadius: 4,
      padding: "22px 24px",
      border: isSaved ? "1.5px solid #555" : "1px solid #e8e6e3",
      transition: "all 0.35s ease",
      animation: anim ? "fadeUp 0.45s ease-out" : "none",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
        <span style={{
          fontSize: 10, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase",
          color: opp.impact === "high" ? "#8a5a3a" : opp.impact === "medium" ? "#7a7a5a" : "#888",
        }}>{IMPACT_LABELS[opp.impact]}</span>
        {isSaved && <span style={{ fontSize: 10, color: "#555", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>SAVED</span>}
      </div>
      <h4 style={{
        fontSize: 15, fontWeight: 700, color: "#2a2a2a", margin: "0 0 8px",
        lineHeight: 1.35, fontFamily: "'Raleway', sans-serif",
      }}>{opp.title}</h4>
      <p style={{ fontSize: 13.5, color: "#777", lineHeight: 1.6, margin: "0 0 18px", fontFamily: "'Raleway', sans-serif" }}>
        {opp.description}
      </p>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => onSave(opp)} style={{
          padding: "8px 18px", borderRadius: 3, cursor: "pointer",
          fontSize: 12, fontWeight: 600, letterSpacing: "0.05em",
          fontFamily: "'Raleway', sans-serif",
          background: isSaved ? "#2a2a2a" : "#fff",
          color: isSaved ? "#fff" : "#2a2a2a",
          border: "1px solid #2a2a2a",
          transition: "all 0.2s",
        }}>{isSaved ? "✓ Saved" : "Save"}</button>
        {!isSaved && (
          <>
            <button onClick={() => onMore(opp)} disabled={moreLoading} style={{
              padding: "8px 18px", borderRadius: 3, cursor: moreLoading ? "wait" : "pointer",
              fontSize: 12, fontWeight: 600, letterSpacing: "0.05em",
              fontFamily: "'Raleway', sans-serif",
              background: "#fff", color: "#888", border: "1px solid #ddd",
              transition: "all 0.2s", opacity: moreLoading ? 0.5 : 1,
            }}>{moreLoading ? "Thinking..." : "More like this"}</button>
            <button onClick={() => onDismiss(opp)} style={{
              padding: "8px 12px", borderRadius: 3, cursor: "pointer",
              fontSize: 12, background: "#fff", color: "#bbb", border: "1px solid #e8e6e3",
              transition: "all 0.2s",
            }}>✕</button>
          </>
        )}
      </div>
    </div>
  );
}

function BriefModal({ opps, context, onClose }) {
  const [email, setEmail] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [briefs, setBriefs] = useState({});
  const [loading, setLoading] = useState(true);
  const [expandedIdx, setExpandedIdx] = useState(0);

  // Generate briefs immediately on mount
  useEffect(() => {
    let cancelled = false;
    async function generate() {
      for (const opp of opps) {
        if (cancelled) return;
        const result = await callAI(
          `Company: ${context.industry}, ${context.description}, ${context.revenue}.\nOpportunity: "${opp.title}" — ${opp.description}\nGenerate a strategy brief.`,
          SYS_BRIEF
        );
        if (!cancelled && result) setBriefs(prev => ({ ...prev, [opp.title]: result }));
      }
      if (!cancelled) setLoading(false);
    }
    generate();
    return () => { cancelled = true; };
  }, []);

  function handleUnlock() {
    if (!email.includes("@")) return;
    setUnlocked(true);
  }

  const briefContent = (
    <div>
      {opps.map((opp, idx) => {
        const brief = briefs[opp.title];
        const isExpanded = expandedIdx === idx;
        const h = HORIZONS.find(x => x.key === opp.horizon);
        return (
          <div key={idx} style={{ marginBottom: 12, borderRadius: 4, border: "1px solid #e8e6e3", overflow: "hidden", background: "#fff" }}>
            <button onClick={unlocked ? () => setExpandedIdx(isExpanded ? -1 : idx) : undefined} style={{
              width: "100%", padding: "18px 24px", border: "none", background: "#fff",
              cursor: unlocked ? "pointer" : "default", display: "flex", justifyContent: "space-between",
              alignItems: "center", fontFamily: "'Raleway', sans-serif",
              borderBottom: isExpanded ? "1px solid #e8e6e3" : "none",
            }}>
              <div style={{ textAlign: "left" }}>
                <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#999" }}>{h.label} · {h.sub}</span>
                <h4 style={{ fontSize: 16, fontWeight: 500, color: "#2a2a2a", margin: "4px 0 0", fontFamily: "'Raleway', sans-serif" }}>{opp.title}</h4>
              </div>
              <span style={{ fontSize: 14, color: "#ccc", transform: isExpanded ? "rotate(180deg)" : "none", transition: "transform 0.25s" }}>▾</span>
            </button>
            {isExpanded && (
              <div style={{ padding: "24px 28px" }}>
                {!brief ? (
                  <div style={{ textAlign: "center", padding: 32 }}>
                    {loading ? (
                      <>
                        <div style={{ width: 20, height: 20, border: "2px solid #e8e6e3", borderTopColor: "#888", borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto 12px" }} />
                        <p style={{ color: "#999", fontSize: 13 }}>Analyzing your opportunity...</p>
                      </>
                    ) : <p style={{ color: "#999", fontSize: 13 }}>Brief could not be generated.</p>}
                  </div>
                ) : (
                  <div style={{ fontSize: 14, color: "#555", lineHeight: 1.7, fontFamily: "'Raleway', sans-serif" }}>
                    <div style={{ marginBottom: 22 }}>
                      <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#999", marginBottom: 8 }}>RECOMMENDED APPROACH</p>
                      <p style={{ margin: 0, color: "#444", lineHeight: 1.7 }}>{brief.approach}</p>
                    </div>
                    <div style={{ marginBottom: 22 }}>
                      <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#999", marginBottom: 10 }}>TECHNOLOGY STACK</p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                        {brief.techStack?.map((t, i) => (
                          <span key={i} style={{ padding: "5px 12px", borderRadius: 3, background: "#f5f4f2", fontSize: 12, fontWeight: 600, color: "#666", border: "1px solid #eee" }}>{t}</span>
                        ))}
                      </div>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 22 }}>
                      <div style={{ padding: "16px 18px", background: "#f5f4f2", borderRadius: 4 }}>
                        <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.1em", color: "#999", textTransform: "uppercase", margin: "0 0 4px" }}>TIMELINE</p>
                        <p style={{ fontSize: 15, fontWeight: 600, color: "#2a2a2a", margin: 0 }}>{brief.timeline}</p>
                      </div>
                      <div style={{ padding: "16px 18px", background: "#f5f4f2", borderRadius: 4 }}>
                        <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.1em", color: "#999", textTransform: "uppercase", margin: "0 0 4px" }}>INVESTMENT</p>
                        <p style={{ fontSize: 15, fontWeight: 600, color: "#2a2a2a", margin: 0 }}>{brief.investment}</p>
                      </div>
                    </div>
                    <div style={{ marginBottom: 22 }}>
                      <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#999", marginBottom: 10 }}>KEY RISKS TO CONSIDER</p>
                      {brief.risks?.map((r, i) => (
                        <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8, alignItems: "flex-start" }}>
                          <span style={{ color: "#ccc", fontSize: 8, marginTop: 5 }}>●</span>
                          <span style={{ fontSize: 13, color: "#666" }}>{r}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ padding: "18px 22px", background: "#f5f4f2", borderRadius: 4, borderLeft: "3px solid #2a2a2a" }}>
                      <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.12em", color: "#999", textTransform: "uppercase", margin: "0 0 6px" }}>RECOMMENDED FIRST STEP</p>
                      <p style={{ margin: 0, color: "#2a2a2a", fontWeight: 600, fontSize: 14 }}>{brief.firstStep}</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
      <div style={{ marginTop: 28, padding: "28px 32px", background: "#2a2a2a", borderRadius: 4, textAlign: "center" }}>
        <p style={{ color: "#fff", fontSize: 17, fontWeight: 300, margin: "0 0 6px", fontFamily: "'Raleway', sans-serif" }}>Want to discuss these opportunities?</p>
        <p style={{ color: "#999", fontSize: 13, margin: "0 0 18px" }}>Book a free 30-minute strategy session with our solutions team</p>
        <button style={{
          padding: "12px 36px", borderRadius: 3, background: "#fff", color: "#2a2a2a",
          border: "none", fontWeight: 600, fontSize: 13, cursor: "pointer",
          fontFamily: "'Raleway', sans-serif", letterSpacing: "0.05em",
        }}>Schedule a Call →</button>
      </div>
    </div>
  );

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(42,42,42,0.4)", zIndex: 1000,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
      backdropFilter: "blur(2px)",
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#faf9f7", borderRadius: 6, maxWidth: 680, width: "100%",
        maxHeight: "85vh", overflow: "auto", padding: "40px 44px",
        border: "1px solid #e8e6e3", position: "relative",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32 }}>
          <div>
            <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#999", margin: "0 0 6px" }}>STRATEGY BRIEF</p>
            <h2 style={{ fontSize: 24, fontWeight: 300, color: "#2a2a2a", margin: 0, fontFamily: "'Raleway', sans-serif" }}>Your Digital Roadmap</h2>
            <p style={{ fontSize: 13, color: "#999", margin: "6px 0 0", fontFamily: "'Raleway', sans-serif" }}>
              {opps.length} opportunit{opps.length > 1 ? "ies" : "y"} selected
            </p>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 18, color: "#bbb", cursor: "pointer", padding: 4 }}>✕</button>
        </div>

        {loading ? (
          /* Phase 1: Crafting — centered loading state */
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <div style={{ width: 24, height: 24, border: "2px solid #e8e6e3", borderTopColor: "#888", borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto 18px" }} />
            <p style={{ fontSize: 16, fontWeight: 300, color: "#2a2a2a", marginBottom: 6, fontFamily: "'Raleway', sans-serif" }}>
              Crafting your strategy report...
            </p>
            <p style={{ fontSize: 13, color: "#999" }}>This will just take a moment</p>
          </div>
        ) : unlocked ? (
          /* Phase 3: Unlocked — show real briefs */
          briefContent
        ) : (
          /* Phase 2: Ready but locked — real briefs blurred with email wall */
          <div style={{ position: "relative" }}>
            <div style={{
              filter: "blur(6px)",
              pointerEvents: "none", userSelect: "none",
            }}>
              {briefContent}
            </div>
            <div style={{
              position: "absolute", inset: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
              zIndex: 10,
            }}>
              <div style={{
                background: "#fff", borderRadius: 6, padding: "36px 40px",
                boxShadow: "0 8px 40px rgba(0,0,0,0.12)", textAlign: "center",
                maxWidth: 420, width: "100%", border: "1px solid #e8e6e3",
              }}>
                <p style={{ fontSize: 16, fontWeight: 300, color: "#2a2a2a", marginBottom: 6, fontFamily: "'Raleway', sans-serif" }}>
                  Your strategy report is ready
                </p>
                <p style={{ fontSize: 13, color: "#999", marginBottom: 22 }}>
                  Enter your email to unlock the full report
                </p>
                <div style={{ display: "flex", gap: 10 }}>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    style={{
                      flex: 1, padding: "12px 16px", borderRadius: 3, border: "1px solid #ddd",
                      fontSize: 14, fontFamily: "'Raleway', sans-serif", outline: "none", background: "#fff",
                    }}
                    onKeyDown={e => e.key === "Enter" && handleUnlock()}
                  />
                  <button onClick={handleUnlock} style={{
                    padding: "12px 28px", borderRadius: 3, background: "#2a2a2a", color: "#fff",
                    border: "none", fontWeight: 600, fontSize: 13, cursor: "pointer",
                    fontFamily: "'Raleway', sans-serif", letterSpacing: "0.05em",
                  }}>Unlock</button>
                </div>
                <p style={{ fontSize: 11, color: "#bbb", marginTop: 12 }}>We'll send you a PDF copy as well</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AIStrategyLab() {
  const [stage, setStage] = useState(1);
  const [context, setContext] = useState({ industry: "", description: "", revenue: "" });
  const [opportunities, setOpportunities] = useState([]);
  const [saved, setSaved] = useState([]);
  const [dismissed, setDismissed] = useState(new Set());
  const [loading, setLoading] = useState(false);
  const [moreLoading, setMoreLoading] = useState(null);
  const [newCards, setNewCards] = useState(new Set());
  const [showBrief, setShowBrief] = useState(false);
  const [surpriseCount, setSurpriseCount] = useState(0);

  async function generateOpportunities() {
    setLoading(true); setStage(2);
    const result = await callAI(
      `Industry: ${context.industry}\nBusiness: ${context.description}\nRevenue: ${context.revenue}\n\nGenerate exactly 9 digital transformation opportunities — 3 for each horizon (h1, h2, h3). Make them highly specific to this business.`,
      SYS_OPPS
    );
    if (result && Array.isArray(result)) {
      setOpportunities(result.map((o, i) => ({ ...o, id: `o-${Date.now()}-${i}` })));
      setNewCards(new Set(result.map((_, i) => `o-${Date.now()}-${i}`)));
      setTimeout(() => setNewCards(new Set()), 500);
    }
    setLoading(false);
  }

  async function handleMore(opp) {
    setMoreLoading(opp.id);
    const result = await callAI(
      `Industry: ${context.industry}\nBusiness: ${context.description}\nRevenue: ${context.revenue}\n\nThe user liked: "${opp.title}" — ${opp.description}\nHorizon: ${opp.horizon}\n\nGenerate exactly 2 VARIATIONS — similar theme, different angle. Keep horizon "${opp.horizon}".`,
      SYS_OPPS
    );
    if (result && Array.isArray(result)) {
      const newOpps = result.map((o, i) => ({ ...o, horizon: opp.horizon, id: `o-${Date.now()}-${i}` }));
      setOpportunities(prev => {
        const idx = prev.findIndex(o => o.id === opp.id);
        if (idx === -1) return [...prev, ...newOpps];
        const copy = [...prev];
        copy.splice(idx + 1, 0, ...newOpps);
        return copy;
      });
      setNewCards(new Set(newOpps.map(o => o.id)));
      setTimeout(() => setNewCards(new Set()), 500);
    }
    setMoreLoading(null);
  }

  async function handleSurprise() {
    if (surpriseCount >= 2) return;
    setLoading(true); setSurpriseCount(c => c + 1);
    const savedTitles = saved.map(s => s.title).join(", ");
    const result = await callAI(
      `Industry: ${context.industry}\nBusiness: ${context.description}\nRevenue: ${context.revenue}\n\nAlready saved: ${savedTitles || "none"}\n\nGenerate 6 COMPLETELY NEW opportunities — 2 per horizon. Surprise with unexpected but relevant ideas.`,
      SYS_OPPS
    );
    if (result && Array.isArray(result)) {
      const newOpps = result.map((o, i) => ({ ...o, id: `o-s-${Date.now()}-${i}` }));
      const savedIds = new Set(saved.map(s => s.id));
      setOpportunities(prev => [...prev.filter(o => savedIds.has(o.id)), ...newOpps]);
      setDismissed(new Set());
      setNewCards(new Set(newOpps.map(o => o.id)));
      setTimeout(() => setNewCards(new Set()), 500);
    }
    setLoading(false);
  }

  function handleSave(opp) {
    if (saved.find(s => s.id === opp.id)) setSaved(prev => prev.filter(s => s.id !== opp.id));
    else setSaved(prev => [...prev, opp]);
  }

  function handleDismiss(opp) {
    setDismissed(prev => new Set([...prev, opp.id]));
  }

  const visibleOpps = opportunities.filter(o => !dismissed.has(o.id));
  const canGenerate = context.industry && context.description && context.revenue;

  return (
    <div style={{ minHeight: "100vh", background: "#faf9f7", fontFamily: "'Raleway', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Raleway:wght@300;400;500;600;700;800&display=swap');
        @keyframes fadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes breathe { 0%, 100% { opacity: 0.4; } 50% { opacity: 0.8; } }
        input:focus { border-color: #aaa !important; outline: none; }
        button:hover { opacity: 0.88; }
        ::selection { background: #2a2a2a; color: #fff; }
        * { box-sizing: border-box; }
      `}</style>

      {/* Header */}
      <header style={{
        padding: "16px 40px",
        borderBottom: "1px solid #e8e6e3",
        background: "#fff",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <img src={LOGO_SRC} alt="Betamonks" style={{ height: 22 }} />
          <span style={{
            fontSize: 10, fontWeight: 600, letterSpacing: "0.12em",
            textTransform: "uppercase", color: "#999",
            padding: "3px 10px", borderRadius: 3, border: "1px solid #e8e6e3",
          }}>AI Strategy Lab</span>
        </div>
        {stage === 2 && saved.length > 0 && (
          <button onClick={() => setShowBrief(true)} style={{
            padding: "10px 24px", borderRadius: 3,
            background: "#2a2a2a", color: "#fff", border: "none",
            fontWeight: 600, fontSize: 13, cursor: "pointer",
            fontFamily: "'Raleway', sans-serif", letterSpacing: "0.04em",
          }}>Build Strategy Brief ({saved.length}) →</button>
        )}
      </header>

      {/* Stage 1 */}
      {stage === 1 && (
        <div style={{ maxWidth: 600, margin: "0 auto", padding: "64px 24px 60px" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{
              fontSize: 10, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase",
              color: "#aaa", marginBottom: 16,
            }}>POWERED BY AI</p>
            <h1 style={{
              fontSize: 32, fontWeight: 300, color: "#2a2a2a", marginBottom: 14,
              letterSpacing: "-0.01em", lineHeight: 1.3,
            }}>
              Discover your next<br />digital opportunity
            </h1>
            <p style={{ fontSize: 15, color: "#888", lineHeight: 1.7, fontWeight: 400 }}>
              Tell us about your business and we'll map out actionable<br />
              opportunities across three time horizons — from quick wins<br />
              you can execute now to strategic bets that shape your future.
            </p>
          </div>

          {/* Visual: three horizons explained */}
          <div style={{
            display: "flex", gap: 1, marginBottom: 36,
            background: "#e8e6e3", borderRadius: 4, overflow: "hidden",
          }}>
            {HORIZONS.map(h => (
              <div key={h.key} style={{
                flex: 1, padding: "20px 16px", background: "#fff", textAlign: "center",
              }}>
                <div style={{ marginBottom: 10 }}><HorizonIcon type={h.key} /></div>
                <p style={{ fontSize: 13, fontWeight: 700, color: "#2a2a2a", margin: "0 0 2px", letterSpacing: "0.02em" }}>{h.label}</p>
                <p style={{ fontSize: 11, color: "#999", margin: 0, fontWeight: 500 }}>{h.sub}</p>
              </div>
            ))}
          </div>

          <div style={{ background: "#fff", borderRadius: 4, padding: "36px 40px", border: "1px solid #e8e6e3" }}>
            {/* Industry */}
            <div style={{ marginBottom: 28 }}>
              <label style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#999", marginBottom: 12, display: "block" }}>INDUSTRY</label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {INDUSTRIES.map(ind => (
                  <button key={ind} onClick={() => setContext(c => ({ ...c, industry: ind }))} style={{
                    padding: "8px 16px", borderRadius: 3, fontSize: 13, fontWeight: 500,
                    border: context.industry === ind ? "1.5px solid #2a2a2a" : "1px solid #e8e6e3",
                    background: context.industry === ind ? "#2a2a2a" : "#fff",
                    color: context.industry === ind ? "#fff" : "#666",
                    cursor: "pointer", fontFamily: "'Raleway', sans-serif", transition: "all 0.2s",
                  }}>{ind}</button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div style={{ marginBottom: 28 }}>
              <label style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#999", marginBottom: 12, display: "block" }}>WHAT DOES YOUR COMPANY DO?</label>
              <input value={context.description} onChange={e => setContext(c => ({ ...c, description: e.target.value }))}
                placeholder="e.g. We manufacture auto parts and sell B2B across South India"
                style={{
                  width: "100%", padding: "13px 16px", borderRadius: 3, border: "1px solid #e8e6e3",
                  fontSize: 14, fontFamily: "'Raleway', sans-serif", outline: "none",
                  background: "#fff", color: "#2a2a2a",
                }}
              />
            </div>

            {/* Revenue */}
            <div style={{ marginBottom: 32 }}>
              <label style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#999", marginBottom: 12, display: "block" }}>ANNUAL REVENUE</label>
              <div style={{ display: "flex", gap: 8 }}>
                {REVENUE_RANGES.map(rev => (
                  <button key={rev} onClick={() => setContext(c => ({ ...c, revenue: rev }))} style={{
                    flex: 1, padding: "10px 8px", borderRadius: 3, fontSize: 13, fontWeight: 500,
                    border: context.revenue === rev ? "1.5px solid #2a2a2a" : "1px solid #e8e6e3",
                    background: context.revenue === rev ? "#2a2a2a" : "#fff",
                    color: context.revenue === rev ? "#fff" : "#666",
                    cursor: "pointer", fontFamily: "'Raleway', sans-serif", transition: "all 0.2s",
                  }}>{rev}</button>
                ))}
              </div>
            </div>

            <button onClick={generateOpportunities} disabled={!canGenerate} style={{
              width: "100%", padding: "14px", borderRadius: 3, border: "none",
              background: canGenerate ? "#2a2a2a" : "#e8e6e3",
              color: canGenerate ? "#fff" : "#bbb",
              fontWeight: 600, fontSize: 14, cursor: canGenerate ? "pointer" : "default",
              fontFamily: "'Raleway', sans-serif", letterSpacing: "0.04em", transition: "all 0.3s",
            }}>Generate My Opportunity Map →</button>
          </div>
        </div>
      )}

      {/* Stage 2 */}
      {stage === 2 && (
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "24px 24px 100px" }}>
          {/* Context bar */}
          <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            marginBottom: 24, padding: "14px 22px", background: "#fff",
            borderRadius: 4, border: "1px solid #e8e6e3",
          }}>
            <div style={{ display: "flex", gap: 16, alignItems: "center", fontSize: 13, color: "#888" }}>
              <span style={{ fontWeight: 600, color: "#2a2a2a" }}>{context.industry}</span>
              <span style={{ color: "#ddd" }}>·</span>
              <span>{context.description}</span>
              <span style={{ color: "#ddd" }}>·</span>
              <span>{context.revenue}</span>
            </div>
            <button onClick={() => { setStage(1); setOpportunities([]); setSaved([]); setDismissed(new Set()); setSurpriseCount(0); }} style={{
              padding: "6px 16px", borderRadius: 3, border: "1px solid #e8e6e3",
              background: "#fff", fontSize: 12, color: "#999", cursor: "pointer",
              fontFamily: "'Raleway', sans-serif", fontWeight: 600,
            }}>← Start over</button>
          </div>

          {loading && opportunities.length === 0 ? (
            <div style={{ textAlign: "center", padding: "100px 0" }}>
              <div style={{
                width: 24, height: 24, border: "2px solid #e8e6e3",
                borderTopColor: "#999", borderRadius: "50%",
                animation: "spin 0.8s linear infinite", margin: "0 auto 18px",
              }} />
              <p style={{ color: "#555", fontSize: 16, fontWeight: 300 }}>Analyzing your business...</p>
              <p style={{ color: "#bbb", fontSize: 13, animation: "breathe 2s ease-in-out infinite" }}>Hand-picking opportunities tailored to your business</p>
            </div>
          ) : (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
                {HORIZONS.map(h => {
                  const hOpps = visibleOpps.filter(o => o.horizon === h.key);
                  return (
                    <div key={h.key}>
                      <div style={{ padding: "14px 0", marginBottom: 16, borderBottom: "2px solid #2a2a2a", display: "flex", alignItems: "center", gap: 10 }}>
                        <HorizonIcon type={h.key} />
                        <div>
                          <h3 style={{ fontSize: 11, fontWeight: 700, color: "#2a2a2a", margin: 0, letterSpacing: "0.12em", textTransform: "uppercase" }}>{h.label}</h3>
                          <span style={{ fontSize: 11, color: "#bbb", fontWeight: 500 }}>{h.sub}</span>
                        </div>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 12, minHeight: 200 }}>
                        {hOpps.map(opp => (
                          <React.Fragment key={opp.id}>
                            <Card opp={opp}
                              onSave={handleSave} onDismiss={handleDismiss} onMore={handleMore}
                              isSaved={!!saved.find(s => s.id === opp.id)}
                              isNew={newCards.has(opp.id)} moreLoading={moreLoading === opp.id}
                            />
                            {moreLoading === opp.id && (
                              <div style={{ padding: 24, borderRadius: 4, border: "1px dashed #ddd", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
                                <div style={{ width: 14, height: 14, border: "2px solid #e8e6e3", borderTopColor: "#999", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                                <span style={{ fontSize: 12, color: "#bbb" }}>Crafting similar ideas...</span>
                              </div>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ display: "flex", justifyContent: "center", marginTop: 28 }}>
                <button onClick={handleSurprise} disabled={surpriseCount >= 2 || loading} style={{
                  padding: "11px 28px", borderRadius: 3, border: "1px solid #e8e6e3",
                  background: "#fff", color: surpriseCount >= 2 ? "#ccc" : "#666",
                  fontWeight: 600, fontSize: 13, cursor: surpriseCount >= 2 ? "default" : "pointer",
                  fontFamily: "'Raleway', sans-serif", letterSpacing: "0.04em",
                }}>Surprise me{surpriseCount > 0 ? ` (${2 - surpriseCount} left)` : ""}</button>
              </div>
            </>
          )}

          {/* Saved tray */}
          {saved.length > 0 && (
            <div style={{
              position: "fixed", bottom: 0, left: 0, right: 0,
              background: "#fff", padding: "16px 32px",
              borderTop: "1px solid #e8e6e3",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 20, zIndex: 100,
            }}>
              <span style={{ fontSize: 12, color: "#999", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>{saved.length} saved</span>
              <span style={{ color: "#e8e6e3" }}>|</span>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {saved.map(s => (
                  <span key={s.id} style={{ padding: "5px 14px", borderRadius: 3, background: "#f5f4f2", color: "#555", fontSize: 12, fontWeight: 500, border: "1px solid #e8e6e3" }}>{s.title}</span>
                ))}
              </div>
              <button onClick={() => setShowBrief(true)} style={{
                padding: "10px 28px", borderRadius: 3, background: "#2a2a2a", color: "#fff",
                border: "none", fontWeight: 600, fontSize: 13, cursor: "pointer",
                fontFamily: "'Raleway', sans-serif", letterSpacing: "0.04em",
              }}>Build Strategy Brief →</button>
            </div>
          )}
        </div>
      )}

      {showBrief && <BriefModal opps={saved} context={context} onClose={() => setShowBrief(false)} />}
    </div>
  );
}
