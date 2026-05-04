import { useState } from "react";

const COLORS = {
  bg: "#0a0e1a",
  surface: "#111827",
  card: "#1a2236",
  border: "#1e3a5f",
  accent: "#f5a623",
  accentGlow: "#f5a62340",
  blue: "#3b82f6",
  blueGlow: "#3b82f620",
  red: "#ef4444",
  green: "#22c55e",
  text: "#e2e8f0",
  muted: "#64748b",
  gold: "#fbbf24",
  silver: "#94a3b8",
  bronze: "#b45309",
};

const ROUNDS = [
  { id: 1, name: "Round 1", time: "9:00 AM", status: "complete" },
  { id: 2, name: "Round 2", time: "10:00 AM", status: "complete" },
  { id: 3, name: "Round 3", time: "11:00 AM", status: "complete" },
  { id: 4, name: "Round 4", time: "12:30 PM", status: "active" },
  { id: 5, name: "Round 5", time: "1:30 PM", status: "upcoming" },
  { id: 6, name: "Round 6", time: "2:30 PM", status: "upcoming" },
  { id: 7, name: "Top Cut", time: "4:00 PM", status: "upcoming" },
];

const PRIZING = [
  { place: "1st", cp: 500, prize: "$1,000 + Trophy", color: COLORS.gold },
  { place: "2nd", cp: 350, prize: "$600", color: COLORS.silver },
  { place: "3rd–4th", cp: 250, prize: "$300", color: COLORS.bronze },
  { place: "5th–8th", cp: 150, prize: "$100", color: "#64748b" },
  { place: "9th–16th", cp: 80, prize: "Promo Pack", color: "#475569" },
  { place: "17th–32nd", cp: 40, prize: "Promo Pack", color: "#374151" },
];

const PLAYERS = [
  { rank: 1, name: "ArcticBlaze", record: "4-0", cp: 320, status: "active" },
  { rank: 2, name: "VelvetStorm", record: "4-0", cp: 285, status: "active" },
  { rank: 3, name: "NeonFang", record: "3-1", cp: 210, status: "active" },
  { rank: 4, name: "CrimsonTide", record: "3-1", cp: 195, status: "active" },
  { rank: 5, name: "IronLeaf", record: "3-1", cp: 180, status: "active" },
  { rank: 6, name: "GhostPulse", record: "3-1", cp: 175, status: "active" },
  { rank: 7, name: "SolarEdge", record: "2-2", cp: 120, status: "active" },
  { rank: 8, name: "TidalForce", record: "2-2", cp: 110, status: "dropped" },
];

const EVENTS = [
  { time: "8:00 AM", event: "Doors Open / Player Check-In", done: true },
  { time: "8:45 AM", event: "Player Meeting & Rules Briefing", done: true },
  { time: "9:00 AM", event: "Round 1 Begins", done: true },
  { time: "12:00 PM", event: "Lunch Break (30 min)", done: true },
  { time: "12:30 PM", event: "Round 4 Begins", done: false },
  { time: "3:30 PM", event: "Swiss Rounds End / Standings Posted", done: false },
  { time: "4:00 PM", event: "Top Cut Begins (Top 8)", done: false },
  { time: "6:30 PM", event: "Finals", done: false },
  { time: "7:30 PM", event: "Awards Ceremony", done: false },
];

const FORMATS = ["Single", "Double", "Swiss-6", "Top 8"];

export default function TournamentDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedFormat, setSelectedFormat] = useState("Swiss-6");
  const [registered, setRegistered] = useState(247);
  const capacity = 256;
  const pct = Math.round((registered / capacity) * 100);

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "standings", label: "Standings" },
    { id: "schedule", label: "Schedule" },
    { id: "prizing", label: "Prizing" },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: COLORS.bg,
      color: COLORS.text,
      fontFamily: "'Courier New', monospace",
    }}>
      {/* Header */}
      <div style={{
        background: `linear-gradient(135deg, #0d1b2e 0%, #1a0a2e 50%, #0d1b2e 100%)`,
        borderBottom: `1px solid ${COLORS.border}`,
        padding: "0 24px",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: "-40px", right: "10%",
          width: "200px", height: "200px",
          background: "radial-gradient(circle, #f5a62330 0%, transparent 70%)",
          borderRadius: "50%", pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", top: "-60px", left: "20%",
          width: "300px", height: "200px",
          background: "radial-gradient(circle, #3b82f620 0%, transparent 70%)",
          borderRadius: "50%", pointerEvents: "none",
        }} />

        <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "24px 0 0" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "#f5a62315", border: "1px solid #f5a62350",
            borderRadius: "4px", padding: "4px 12px", marginBottom: "12px",
          }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: COLORS.accent, display: "inline-block" }} />
            <span style={{ fontSize: "11px", color: COLORS.accent, letterSpacing: "2px", fontWeight: "bold" }}>
              POKÉMON CHAMPIONS · LIVE OPS SYSTEM
            </span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <h1 style={{
                fontSize: "clamp(20px, 4vw, 32px)", fontWeight: "900",
                letterSpacing: "-0.5px", margin: "0 0 4px", color: "#fff",
                textShadow: `0 0 40px ${COLORS.accentGlow}`,
              }}>
                2026 Seattle Regional Championships
              </h1>
              <p style={{ margin: 0, color: COLORS.muted, fontSize: "13px", letterSpacing: "1px" }}>
                POKÉMON CHAMPIONS · MAY 16, 2026 · CLIMATE PLEDGE ARENA · SEATTLE, WA
              </p>
            </div>
            <div style={{
              background: "#22c55e15", border: "1px solid #22c55e40",
              borderRadius: "6px", padding: "8px 16px", textAlign: "center",
            }}>
              <div style={{ fontSize: "10px", color: COLORS.green, letterSpacing: "2px", marginBottom: "2px" }}>STATUS</div>
              <div style={{ fontSize: "14px", fontWeight: "bold", color: COLORS.green }}>● LIVE — RD 4</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: "0", marginTop: "24px" }}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  background: activeTab === tab.id ? COLORS.card : "transparent",
                  border: "none",
                  borderTop: activeTab === tab.id ? `2px solid ${COLORS.accent}` : "2px solid transparent",
                  color: activeTab === tab.id ? COLORS.accent : COLORS.muted,
                  padding: "12px 24px",
                  cursor: "pointer",
                  fontSize: "12px",
                  letterSpacing: "1.5px",
                  fontFamily: "'Courier New', monospace",
                  fontWeight: activeTab === tab.id ? "bold" : "normal",
                  transition: "all 0.2s",
                }}
              >
                {tab.label.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "28px 24px" }}>

        {/* OVERVIEW */}
        {activeTab === "overview" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", marginBottom: "28px" }}>
              {[
                { label: "Registered Players", value: registered, sub: `${capacity - registered} spots left`, accent: COLORS.blue },
                { label: "Current Round", value: "4 / 6", sub: "Swiss Format", accent: COLORS.accent },
                { label: "Active Players", value: "231", sub: "16 dropped", accent: COLORS.green },
                { label: "Championship Points", value: "500", sub: "Max (1st Place)", accent: COLORS.gold },
              ].map((s, i) => (
                <div key={i} style={{
                  background: COLORS.card, border: `1px solid ${COLORS.border}`,
                  borderTop: `3px solid ${s.accent}`, borderRadius: "8px", padding: "20px",
                }}>
                  <div style={{ fontSize: "11px", color: COLORS.muted, letterSpacing: "1px", marginBottom: "8px" }}>{s.label.toUpperCase()}</div>
                  <div style={{ fontSize: "28px", fontWeight: "900", color: s.accent }}>{s.value}</div>
                  <div style={{ fontSize: "11px", color: COLORS.muted, marginTop: "4px" }}>{s.sub}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "28px" }}>
              <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: "8px", padding: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                  <span style={{ fontSize: "11px", letterSpacing: "1px", color: COLORS.muted }}>REGISTRATION CAPACITY</span>
                  <span style={{ fontSize: "12px", color: COLORS.accent, fontWeight: "bold" }}>{pct}%</span>
                </div>
                <div style={{ background: "#1e293b", borderRadius: "4px", height: "10px", overflow: "hidden", marginBottom: "12px" }}>
                  <div style={{
                    width: `${pct}%`, height: "100%",
                    background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.accent})`,
                    borderRadius: "4px", transition: "width 0.5s ease",
                  }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: COLORS.muted }}>
                  <span>{registered} registered</span>
                  <span>{capacity} cap</span>
                </div>
                <div style={{ marginTop: "16px", display: "flex", gap: "8px" }}>
                  <button onClick={() => setRegistered(r => Math.min(r + 1, capacity))} style={{
                    flex: 1, background: COLORS.blueGlow, border: `1px solid ${COLORS.blue}`,
                    color: COLORS.blue, padding: "8px", borderRadius: "4px",
                    cursor: "pointer", fontSize: "11px", fontFamily: "'Courier New', monospace",
                  }}>+ ADD PLAYER</button>
                  <button onClick={() => setRegistered(r => Math.max(r - 1, 0))} style={{
                    flex: 1, background: "#ef444415", border: `1px solid ${COLORS.red}`,
                    color: COLORS.red, padding: "8px", borderRadius: "4px",
                    cursor: "pointer", fontSize: "11px", fontFamily: "'Courier New', monospace",
                  }}>− REMOVE</button>
                </div>
              </div>

              <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: "8px", padding: "20px" }}>
                <div style={{ fontSize: "11px", letterSpacing: "1px", color: COLORS.muted, marginBottom: "12px" }}>TOURNAMENT FORMAT</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                  {FORMATS.map(f => (
                    <button key={f} onClick={() => setSelectedFormat(f)} style={{
                      background: selectedFormat === f ? COLORS.accentGlow : "#1e293b",
                      border: `1px solid ${selectedFormat === f ? COLORS.accent : COLORS.border}`,
                      color: selectedFormat === f ? COLORS.accent : COLORS.muted,
                      borderRadius: "4px", padding: "10px", cursor: "pointer",
                      fontSize: "12px", fontFamily: "'Courier New', monospace",
                      fontWeight: selectedFormat === f ? "bold" : "normal",
                      transition: "all 0.2s",
                    }}>{f}</button>
                  ))}
                </div>
                <div style={{
                  marginTop: "16px", padding: "10px", background: "#1e293b",
                  borderRadius: "4px", fontSize: "11px", color: COLORS.muted, lineHeight: "1.6",
                }}>
                  {selectedFormat === "Swiss-6" && "6 rounds of Swiss pairings. All players complete all rounds. Top 8 advance to elimination bracket."}
                  {selectedFormat === "Single" && "Single elimination. One loss ends the run. High stakes from round one."}
                  {selectedFormat === "Double" && "Double elimination. Players get a second chance after first loss."}
                  {selectedFormat === "Top 8" && "Top 8 players from Swiss advance to Best-of-3 elimination rounds."}
                </div>
              </div>
            </div>

            <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: "8px", padding: "20px" }}>
              <div style={{ fontSize: "11px", letterSpacing: "1px", color: COLORS.muted, marginBottom: "16px" }}>ROUND TRACKER</div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {ROUNDS.map((r) => (
                  <div key={r.id} style={{ flex: "1", minWidth: "80px", textAlign: "center" }}>
                    <div style={{
                      padding: "12px 8px",
                      background: r.status === "complete" ? "#22c55e15" : r.status === "active" ? COLORS.accentGlow : "#1e293b",
                      border: `1px solid ${r.status === "complete" ? "#22c55e40" : r.status === "active" ? COLORS.accent : COLORS.border}`,
                      borderRadius: "6px", marginBottom: "6px",
                    }}>
                      <div style={{ fontSize: "16px", color: r.status === "complete" ? COLORS.green : r.status === "active" ? COLORS.accent : COLORS.muted }}>
                        {r.status === "complete" ? "✓" : r.status === "active" ? "●" : "○"}
                      </div>
                    </div>
                    <div style={{ fontSize: "10px", color: COLORS.muted }}>{r.name}</div>
                    <div style={{ fontSize: "10px", color: COLORS.muted }}>{r.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STANDINGS */}
        {activeTab === "standings" && (
          <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: "8px", overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: "11px", letterSpacing: "1px", color: COLORS.muted }}>LIVE STANDINGS — AFTER ROUND 4</span>
              <span style={{ fontSize: "11px", color: COLORS.green }}>● UPDATING</span>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#1e293b" }}>
                  {["#", "PLAYER", "RECORD", "SEASON CP", "STATUS"].map(h => (
                    <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: "10px", color: COLORS.muted, letterSpacing: "1px", borderBottom: `1px solid ${COLORS.border}` }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PLAYERS.map((p, i) => (
                  <tr key={p.rank} style={{ borderBottom: `1px solid ${COLORS.border}`, background: i % 2 === 0 ? "transparent" : "#ffffff05", opacity: p.status === "dropped" ? 0.4 : 1 }}>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{ color: p.rank <= 8 ? COLORS.gold : COLORS.muted, fontWeight: p.rank <= 8 ? "bold" : "normal", fontSize: "13px" }}>#{p.rank}</span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{ color: COLORS.text, fontWeight: "bold", fontSize: "13px" }}>{p.name}</span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{ color: p.record.startsWith("4") ? COLORS.green : COLORS.text, fontSize: "13px" }}>{p.record}</span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{ color: COLORS.accent, fontSize: "13px" }}>{p.cp}</span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{
                        fontSize: "10px", padding: "3px 8px", borderRadius: "4px",
                        background: p.status === "active" ? "#22c55e15" : "#ef444415",
                        border: `1px solid ${p.status === "active" ? "#22c55e40" : "#ef444440"}`,
                        color: p.status === "active" ? COLORS.green : COLORS.red,
                        letterSpacing: "1px",
                      }}>{p.status.toUpperCase()}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ padding: "12px 20px", borderTop: `1px solid ${COLORS.border}`, fontSize: "11px", color: COLORS.muted }}>
              ★ Top 8 players advance to Top Cut elimination bracket at 4:00 PM
            </div>
          </div>
        )}

        {/* SCHEDULE */}
        {activeTab === "schedule" && (
          <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: "8px", padding: "24px" }}>
            <div style={{ fontSize: "11px", letterSpacing: "1px", color: COLORS.muted, marginBottom: "24px" }}>EVENT SCHEDULE — MAY 16, 2026</div>
            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", left: "79px", top: "0", bottom: "0", width: "1px", background: COLORS.border }} />
              {EVENTS.map((e, i) => (
                <div key={i} style={{ display: "flex", gap: "24px", marginBottom: "20px", alignItems: "flex-start" }}>
                  <div style={{ width: "70px", textAlign: "right", fontSize: "11px", color: COLORS.muted, paddingTop: "2px", flexShrink: 0 }}>{e.time}</div>
                  <div style={{
                    width: "18px", height: "18px", borderRadius: "50%", flexShrink: 0,
                    background: e.done ? COLORS.green : COLORS.border,
                    border: `2px solid ${e.done ? COLORS.green : COLORS.border}`,
                    position: "relative", zIndex: 1,
                    display: "flex", alignItems: "center", justifyContent: "center", marginTop: "1px",
                  }}>
                    {e.done && <span style={{ color: "#000", fontSize: "10px", fontWeight: "bold" }}>✓</span>}
                  </div>
                  <div style={{ fontSize: "13px", color: e.done ? COLORS.muted : COLORS.text, paddingTop: "2px", fontWeight: e.done ? "normal" : "bold" }}>
                    {e.event}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PRIZING */}
        {activeTab === "prizing" && (
          <div>
            <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: "8px", overflow: "hidden", marginBottom: "20px" }}>
              <div style={{ padding: "16px 20px", borderBottom: `1px solid ${COLORS.border}` }}>
                <span style={{ fontSize: "11px", letterSpacing: "1px", color: COLORS.muted }}>CHAMPIONSHIP POINTS + PRIZING TABLE</span>
              </div>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "#1e293b" }}>
                    {["PLACEMENT", "CHAMP. POINTS", "PRIZE"].map(h => (
                      <th key={h} style={{ padding: "10px 20px", textAlign: "left", fontSize: "10px", color: COLORS.muted, letterSpacing: "1px", borderBottom: `1px solid ${COLORS.border}` }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {PRIZING.map((p, i) => (
                    <tr key={i} style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                      <td style={{ padding: "16px 20px" }}>
                        <span style={{ color: p.color, fontWeight: "bold", fontSize: "14px" }}>{p.place}</span>
                      </td>
                      <td style={{ padding: "16px 20px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <div style={{ height: "6px", borderRadius: "3px", width: `${(p.cp / 500) * 120}px`, background: `linear-gradient(90deg, ${p.color}, ${p.color}80)` }} />
                          <span style={{ color: COLORS.accent, fontWeight: "bold", fontSize: "14px" }}>{p.cp}</span>
                        </div>
                      </td>
                      <td style={{ padding: "16px 20px", color: COLORS.text, fontSize: "13px" }}>{p.prize}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: "8px", padding: "20px" }}>
              <div style={{ fontSize: "11px", letterSpacing: "1px", color: COLORS.muted, marginBottom: "12px" }}>CP SEASON NOTES</div>
              <div style={{ fontSize: "12px", color: COLORS.muted, lineHeight: "1.8" }}>
                • Championship Points earned here count toward the 2026 Pokémon World Championships qualification.<br />
                • Players may count their best results from Regional, Special, and International events.<br />
                • Minimum 400 CP required to qualify for Day 2 at Worlds in the Masters Division.<br />
                • Points are awarded per product category (Champions VG, TCG, GO).
              </div>
            </div>
          </div>
        )}
      </div>

      <div style={{ borderTop: `1px solid ${COLORS.border}`, padding: "16px 24px", textAlign: "center", fontSize: "10px", color: COLORS.muted, letterSpacing: "1px" }}>
        POKÉMON CHAMPIONS COMPETITIVE PROGRAMS · LIVE OPS DASHBOARD · SEATTLE REGIONAL 2026
      </div>
    </div>
  );
}
