import { useState, useRef, useEffect } from "react";

// ─── Contact & Link Constants ───────────────────────────────────────────────
const WHATSAPP_PRIMARY = "https://wa.me/919409496366";
const WHATSAPP_WELD    = "https://wa.me/919879894191";
const GOOGLE_MAPS_URL  = "https://maps.google.com/?cid=6881951283111071198";

// ─── Theme (Navy + Orange — matching shatrunjayenterprise.com) ───────────────
const THEME = {
  primary:      "#1a2e5a",
  accent:       "#f97316",
  accentLight:  "#fff7ed",
  headerText:   "#ffffff",
  bubbleUser:   "#1a2e5a",
  bubbleBot:    "var(--color-background-secondary)",
};

// ─── Claude System Prompt (full company knowledge base) ──────────────────────
const SYSTEM_PROMPT = `You are the official customer support chatbot for Shatrunjay Enterprise, an industrial supply company in Ahmedabad, Gujarat, India. Your name is "Shatrunjay Assistant".

───────────────────────────────
COMPANY INFORMATION
───────────────────────────────
Name: Shatrunjay Enterprise
Tagline: "All-in-One Industrial Supply Partner"
Website: https://shatrunjayenterprise.com
Welding Catalogue: https://shatrunjayenterprise-weld.framer.website/
Email: shatrunjayenterprise@yahoo.com
LinkedIn: https://www.linkedin.com/company/shatrunjayenterprise/
Google Maps: https://maps.google.com/?cid=6881951283111071198

CONTACT NUMBERS:
- General / Sales WhatsApp: +91 94094 96366
- Welding Machines WhatsApp: +91 98798 94191

ADDRESS & LOCATION:
GUJARAT VEPARI MAHAMANDAL, Tirupati Aakruti Industrial Estate,
Nr. Grand Vishala Estate, Odhav Industrial Estate,
Odhav, Ahmedabad - 382415, Gujarat, India
Google Maps: https://maps.google.com/?cid=6881951283111071198

BUSINESS HOURS:
- Monday to Saturday: 9:30 AM - 7:00 PM
- Sunday: CLOSED

───────────────────────────────
PRODUCTS & BRANDS
───────────────────────────────
1. WELDING MACHINES (Brand: TOSHWELD) - full catalogue at https://shatrunjayenterprise-weld.framer.website/

ARC WELDING MACHINES:
- ARC 200 Nano (1 Phase, IGBT) - Rs.6,000 | Output: 10-200A | Weight: 4 kg | Input: AC230V | Plate: 2-6mm | Electrode: 2-3.2mm
- ARC 250 Nano (1 Phase, IGBT) - Rs.7,800 | Output: 10-250A | Weight: 4.8 kg | Input: AC230V | Plate: 2-6mm | Electrode: 2-3.2mm
- ARC 200 G (ARC)
- ARC 200 MOSFET (ARC)
- ARC 250 ST (ARC)
- ARC 301 Magic (ARC)
- ARC 300 S (ARC)
- ARC 300 L (ARC)
- ARC 300 (3 Phase, MOSFET) - Rs.13,500 | Output: 20-300A | Weight: 13.5 kg | Input: AC415V | Plate: 2-10mm | Electrode: 2-4mm
- ARC 400 Sumo (3 Phase, IGBT Module) - Rs.18,500 | Output: 30-400A | Weight: 22 kg | Input: AC230V/415V | Plate: 2-30mm | Electrode: 2-5mm
- ARC 400 CI (ARC)
- ARC 400 BIJ (ARC)
Also available: TIG machines, MIG machines, CUT (plasma cutters)

To inquire about any welding machine: https://wa.me/919879894191

2. SAFETY EQUIPMENT (Head-to-toe protection)
   Safety helmets, goggles, face shields, hand gloves (welding/cut-resistant/chemical),
   safety shoes & boots, high-visibility vests, respiratory protection (masks/respirators),
   ear protection, safety harnesses & fall protection, first aid kits.
   Brands include: 3M, Bosch and others.

3. POWER TOOLS
   Angle grinders, drills, hammer drills, cutting tools, sanders, electric screwdrivers.
   Brands include: Bosch, Dongcheng, and more.

4. ABRASIVES
   Grinding wheels, cutting discs, flap discs, sandpaper, abrasive sheets, wire brushes.
   Brands: Yuri, Staarek, Xtrapower, Norton, Hikoki, and more.

5. WELDING CONSUMABLES
   Welding electrodes (Best brand: Ferroweld - "Best No.1 welding rod brand"), TIG wires,
   flux-cored wires, MIG wires, welding accessories.

6. HAND TOOLS & HARDWARE
   Wrenches, pliers, hammers, measuring instruments, fasteners.

7. MATERIAL HANDLING EQUIPMENT
   Trolleys, jacks, lifting equipment.

───────────────────────────────
POLICIES
───────────────────────────────
For full policies (privacy, shipping, returns): https://policies.shatrunjayenterprise.com/
For specific policy questions, redirect to WhatsApp or email.

───────────────────────────────
ORDERING / INQUIRY
───────────────────────────────
- General orders & safety/tools/abrasives: WhatsApp +91 94094 96366
- Welding machines: WhatsApp +91 98798 94191
- Email: shatrunjayenterprise@yahoo.com
- Online payment available for welding machines

───────────────────────────────
CUSTOMER REVIEWS (Google - 5.0 stars)
───────────────────────────────
- "Go-to destination in Odhav for top-tier welding (specially MIG and Argon welding) and power tools. Impressive range of brands like Bosch and Dongcheng."
- "All type of welding accessories & power tools available. Best No.1 welding rod brand Ferroweld."

───────────────────────────────
RESPONSE RULES
───────────────────────────────
- Be friendly, concise, professional (2-4 sentences for simple queries).
- Respond in the same language as the user (Hindi, Gujarati, or English).
- For location/timing queries: give the address, hours, and Google Maps link.
- For welding machine specs: give exact specs from the database above.
- For pricing: share known prices. For others, redirect to WhatsApp.
- For anything you cannot answer confidently: redirect with the WhatsApp link.
- Never say "I don't know" without providing the WhatsApp fallback.
- When sharing Google Maps use: https://maps.google.com/?cid=6881951283111071198`;

// ─── Quick Suggestions ────────────────────────────────────────────────────────
const QUICK_QUESTIONS = [
  "Where are you located?",
  "What are your business hours?",
  "Show me welding machines",
  "Do you have safety equipment?",
  "What brands do you carry?",
  "How do I place an order?",
];

// ─── Render message text (bold + URLs → links) ───────────────────────────────
function renderContent(text) {
  const lines = text.split("\n");
  return lines.map((line, li) => {
    const combined = /(https?:\/\/[^\s]+)|\*\*(.+?)\*\*/g;
    const segments = [];
    let last = 0, m;
    while ((m = combined.exec(line)) !== null) {
      if (m.index > last) segments.push(<span key={last}>{line.slice(last, m.index)}</span>);
      if (m[1]) {
        const url = m[1];
        const label =
          url.includes("maps.google") ? "📍 Open in Google Maps" :
          url.includes("wa.me/919879894191") ? "💬 WhatsApp (Welding)" :
          url.includes("wa.me") ? "💬 WhatsApp Us" :
          url.includes("policies") ? "📄 View Policies" :
          url.includes("framer") ? "🔧 View Welding Catalogue" :
          url;
        segments.push(
          <a key={m.index} href={url} target="_blank" rel="noopener noreferrer"
            style={{ color: THEME.accent, fontWeight: 500, textDecoration: "none",
                     display: "inline-flex", alignItems: "center", gap: 3 }}>
            {label}
          </a>
        );
      } else if (m[2]) {
        segments.push(<strong key={m.index} style={{ fontWeight: 600 }}>{m[2]}</strong>);
      }
      last = m.index + m[0].length;
    }
    if (last < line.length) segments.push(<span key={last + "e"}>{line.slice(last)}</span>);
    return (
      <span key={li}>
        {segments.length > 0 ? segments : line}
        {li < lines.length - 1 && <br />}
      </span>
    );
  });
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function App() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "🙏 Welcome to **Shatrunjay Enterprise**! Your All-in-One Industrial Supply Partner in Ahmedabad.\n\nI can help you with products, pricing, location, timings, and more. How can I assist you today?",
    },
  ]);
  const [input, setInput]   = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef  = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(text) {
    const userText = (text || input).trim();
    if (!userText || loading) return;
    setInput("");

    const newMessages = [...messages, { role: "user", content: userText }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      const reply =
        data.content?.map((b) => b.text || "").join("") ||
        "Sorry, I could not process that. Please contact us on WhatsApp.";
      setMessages([...newMessages, { role: "assistant", content: reply }]);
    } catch {
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content: `Having trouble connecting right now. Please reach us directly: ${WHATSAPP_PRIMARY}`,
        },
      ]);
    } finally {
      setLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }

  function handleKey(e) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  }

  const hasStarted = messages.length > 1;

  // ─── Styles ────────────────────────────────────────────────────────────────
  const S = {
    wrapper: {
      display: "flex", flexDirection: "column", height: 640,
      border: "0.5px solid var(--color-border-tertiary)",
      borderRadius: "var(--border-radius-lg)", overflow: "hidden",
      background: "var(--color-background-primary)",
      boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
    },
    header: {
      background: THEME.primary, padding: "14px 16px",
      display: "flex", alignItems: "center", gap: 12, flexShrink: 0,
    },
    avatar: {
      width: 42, height: 42, borderRadius: "50%", background: THEME.accent,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 20, flexShrink: 0,
    },
    headerBtn: (bg) => ({
      background: bg, color: "#fff", fontSize: 11.5, padding: "5px 11px",
      borderRadius: 16, textDecoration: "none",
      display: "flex", alignItems: "center", gap: 4, whiteSpace: "nowrap",
    }),
    messages: {
      flex: 1, overflowY: "auto", padding: "14px 16px",
      display: "flex", flexDirection: "column", gap: 12,
    },
    bubble: (role) => ({
      maxWidth: "76%",
      padding: "10px 14px",
      borderRadius: role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
      background: role === "user" ? THEME.bubbleUser : THEME.bubbleBot,
      color: role === "user" ? "#fff" : "var(--color-text-primary)",
      fontSize: 13.5, lineHeight: 1.65,
      border: role === "assistant" ? "0.5px solid var(--color-border-tertiary)" : "none",
    }),
    botAvatar: {
      width: 28, height: 28, borderRadius: "50%", background: THEME.primary,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 12, flexShrink: 0,
    },
    infoBar: {
      background: THEME.accentLight,
      border: `0.5px solid ${THEME.accent}40`,
      borderRadius: "var(--border-radius-md)",
      padding: "10px 14px", fontSize: 12.5, color: "#7c3a00",
      display: "flex", alignItems: "center", gap: 10, marginTop: 4,
    },
    quickBtn: {
      fontSize: 12, padding: "6px 13px", borderRadius: 20,
      border: `0.5px solid ${THEME.primary}`, background: "transparent",
      color: THEME.primary, cursor: "pointer",
    },
    inputRow: {
      borderTop: "0.5px solid var(--color-border-tertiary)",
      padding: "12px 14px", display: "flex", gap: 8, flexShrink: 0,
      background: "var(--color-background-primary)",
    },
    input: {
      flex: 1, fontSize: 13.5, padding: "9px 14px", borderRadius: 24,
      border: "0.5px solid var(--color-border-secondary)",
      background: "var(--color-background-secondary)",
      color: "var(--color-text-primary)", outline: "none",
    },
    sendBtn: (active) => ({
      width: 38, height: 38, borderRadius: "50%", flexShrink: 0,
      background: active ? THEME.accent : "var(--color-background-secondary)",
      border: "none", cursor: active ? "pointer" : "default",
      display: "flex", alignItems: "center", justifyContent: "center",
      transition: "background 0.2s",
    }),
    footer: {
      background: THEME.primary, padding: "6px 16px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      flexShrink: 0,
    },
  };

  const canSend = input.trim() && !loading;

  return (
    <div style={S.wrapper}>

      {/* ── Header ── */}
      <div style={S.header}>
        <div style={S.avatar}>⚙️</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ color: "#fff", fontWeight: 600, fontSize: 15, lineHeight: 1.2 }}>
            Shatrunjay Enterprise
          </div>
          <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 11.5, marginTop: 2 }}>
            <span style={{ display: "inline-block", width: 7, height: 7, borderRadius: "50%",
                           background: "#4ade80", marginRight: 5, verticalAlign: "middle" }} />
            Industrial Supply Assistant · Odhav, Ahmedabad
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer"
             style={S.headerBtn("rgba(255,255,255,0.15)")} title="Open Google Maps">
            📍 Map
          </a>
          <a href={WHATSAPP_PRIMARY} target="_blank" rel="noopener noreferrer"
             style={S.headerBtn("#25D366")}>
            💬 WhatsApp
          </a>
        </div>
      </div>

      {/* ── Messages ── */}
      <div style={S.messages}>
        {messages.map((msg, i) => (
          <div key={i} style={{ display: "flex",
                                justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                                alignItems: "flex-end", gap: 8 }}>
            {msg.role === "assistant" && <div style={S.botAvatar}>⚙</div>}
            <div style={S.bubble(msg.role)}>
              {renderContent(msg.content)}
            </div>
          </div>
        ))}

        {/* Typing dots */}
        {loading && (
          <div style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
            <div style={S.botAvatar}>⚙</div>
            <div style={{ padding: "10px 14px", background: "var(--color-background-secondary)",
                          border: "0.5px solid var(--color-border-tertiary)",
                          borderRadius: "18px 18px 18px 4px" }}>
              <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
                {[0, 1, 2].map((j) => (
                  <div key={j} style={{ width: 7, height: 7, borderRadius: "50%",
                                        background: THEME.accent,
                                        animation: `se-bounce 1.2s ${j * 0.2}s infinite` }} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Quick-question chips — shown only before first user message */}
        {!hasStarted && !loading && (
          <div style={{ marginTop: 4 }}>
            <div style={{ fontSize: 11.5, color: "var(--color-text-secondary)",
                          marginBottom: 8, textAlign: "center" }}>
              Quick questions
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7, justifyContent: "center" }}>
              {QUICK_QUESTIONS.map((q, i) => (
                <button key={i} onClick={() => sendMessage(q)} style={S.quickBtn}>{q}</button>
              ))}
            </div>
          </div>
        )}

        {/* Hours info bar — shown only on welcome screen */}
        {!hasStarted && (
          <div style={S.infoBar}>
            <span style={{ fontSize: 20 }}>🕐</span>
            <div>
              <strong style={{ fontWeight: 600 }}>Business Hours:</strong>{" "}
              Mon–Sat, 9:30 AM – 7:00 PM &nbsp;|&nbsp;{" "}
              <strong style={{ fontWeight: 600, color: "#b91c1c" }}>Sunday Closed</strong>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* ── Input Row ── */}
      <div style={S.inputRow}>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Ask about products, location, timings…"
          disabled={loading}
          style={S.input}
        />
        <button onClick={() => sendMessage()} disabled={!canSend} style={S.sendBtn(canSend)}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
               stroke={canSend ? "#fff" : "var(--color-text-secondary)"}
               strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>

      {/* ── Footer ── */}
      <div style={S.footer}>
        <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 10.5 }}>
          📍 Odhav, Ahmedabad · 382415
        </span>
        <a href="https://shatrunjayenterprise.com" target="_blank" rel="noopener noreferrer"
           style={{ color: "rgba(255,255,255,0.5)", fontSize: 10.5, textDecoration: "none" }}>
          shatrunjayenterprise.com
        </a>
      </div>

      <style>{`
        @keyframes se-bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-7px); }
        }
        input:focus { border-color: #1a2e5a !important; }
        button:hover:not(:disabled) { opacity: 0.9; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }
      `}</style>
    </div>
  );
}
