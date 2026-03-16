import { useState, useEffect, useCallback, useRef } from "react";

const GAME_WIDTH = 400;
const GAME_HEIGHT = 600;

const COLORS = {
  aibNavy: "#003366",
  aibTeal: "#00838F",
  accenturePurple: "#A100FF",
  emerald: "#00C853",
  gold: "#FFD600",
  pink: "#FF4081",
  skyBlue: "#40C4FF",
  cream: "#FFF8E1",
  darkBg: "#0A1628",
  white: "#FFFFFF",
  coral: "#FF6B6B",
  lavender: "#C5B3E6",
  stPatGreen: "#228B22",
  shamrock: "#009A44",
  orange: "#FF6F00",
  red: "#D32F2F",
  saffron: "#FF6F00",
};

// ─── SPRITES ───────────────────────────────────────────

const NehaSprite = ({ size = 50, style = {}, celebrating = false }) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 50 60" style={style}>
    <ellipse cx="25" cy="14" rx="13" ry="14" fill="#1a1a1a" />
    <ellipse cx="25" cy="16" rx="10" ry="11" fill="#C68642" />
    <ellipse cx="21" cy="15" rx="1.8" ry="2" fill="#1a1a1a" />
    <ellipse cx="29" cy="15" rx="1.8" ry="2" fill="#1a1a1a" />
    <circle cx="21.5" cy="14.5" r="0.6" fill="white" />
    <circle cx="29.5" cy="14.5" r="0.6" fill="white" />
    <path d="M20 20 Q25 25 30 20" stroke="#8B4513" strokeWidth="1.2" fill="none" />
    <circle cx="24" cy="18" r="0.8" fill={COLORS.gold} />
    <path d="M15 8 L19 3 L22 7 L25 1 L28 7 L31 3 L35 8" fill={COLORS.gold} stroke={COLORS.orange} strokeWidth="0.5" />
    <circle cx="25" cy="4" r="1.5" fill={COLORS.pink} />
    <path d="M12 14 Q10 30 14 45" stroke="#1a1a1a" strokeWidth="3" fill="none" />
    <path d="M38 14 Q40 30 36 45" stroke="#1a1a1a" strokeWidth="3" fill="none" />
    <rect x="14" y="26" rx="4" width="22" height="20" fill={celebrating ? COLORS.shamrock : COLORS.lavender} />
    <ellipse cx="25" cy="27" rx="11" ry="4" fill={celebrating ? COLORS.shamrock : COLORS.lavender} />
    <line x1="14" y1="32" x2="36" y2="32" stroke={celebrating ? "#1a6e2e" : "#b8a4d6"} strokeWidth="0.5" />
    <line x1="14" y1="37" x2="36" y2="37" stroke={celebrating ? "#1a6e2e" : "#b8a4d6"} strokeWidth="0.5" />
    <line x1="14" y1="42" x2="36" y2="42" stroke={celebrating ? "#1a6e2e" : "#b8a4d6"} strokeWidth="0.5" />
    <line x1="18" y1="27" x2="14" y2="46" stroke="#2d3748" strokeWidth="2" />
    <rect x="18" y="46" width="5" height="10" rx="2" fill="#4A6FA5" />
    <rect x="27" y="46" width="5" height="10" rx="2" fill="#4A6FA5" />
    <ellipse cx="20" cy="57" rx="4" ry="2" fill="#333" />
    <ellipse cx="30" cy="57" rx="4" ry="2" fill="#333" />
  </svg>
);

const FabioSprite = ({ size = 50, style = {}, holdingSign = false }) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 50 60" style={style}>
    <ellipse cx="25" cy="13" rx="11" ry="12" fill="#3E2723" />
    <ellipse cx="25" cy="16" rx="10" ry="11" fill="#E0B08A" />
    <ellipse cx="21" cy="15" rx="1.5" ry="1.8" fill="#1a1a1a" />
    <ellipse cx="29" cy="15" rx="1.5" ry="1.8" fill="#1a1a1a" />
    <path d="M21 20 Q25 23 29 20" stroke="#8B4513" strokeWidth="1" fill="none" />
    <rect x="14" y="26" rx="3" width="22" height="20" fill="#2d3748" />
    <ellipse cx="25" cy="27" rx="11" ry="4" fill="#2d3748" />
    <rect x="18" y="46" width="5" height="10" rx="2" fill="#4A6FA5" />
    <rect x="27" y="46" width="5" height="10" rx="2" fill="#4A6FA5" />
    <ellipse cx="20" cy="57" rx="4" ry="2" fill="#333" />
    <ellipse cx="30" cy="57" rx="4" ry="2" fill="#333" />
    {holdingSign && (
      <g>
        <rect x="34" y="10" width="50" height="20" rx="3" fill="white" stroke={COLORS.emerald} strokeWidth="1" />
        <text x="59" y="23" textAnchor="middle" fontSize="5" fill={COLORS.aibNavy} fontWeight="bold">Welcome Neha!</text>
        <text x="59" y="29" textAnchor="middle" fontSize="3.5" fill={COLORS.emerald}>🇮🇪 Shipped to Prod</text>
      </g>
    )}
  </svg>
);

const PlaneSprite = ({ size = 120, style = {} }) => (
  <svg width={size} height={size * 0.45} viewBox="0 0 120 54" style={style}>
    <ellipse cx="60" cy="30" rx="50" ry="12" fill="#e8e8e8" />
    <ellipse cx="60" cy="28" rx="48" ry="8" fill="#f5f5f5" />
    <path d="M110 30 Q120 28 118 32 Q116 34 110 32 Z" fill="#ccc" />
    <path d="M10 30 L4 10 L18 24 Z" fill="#2196F3" />
    <path d="M10 30 L6 40 L16 34 Z" fill="#1976D2" />
    <path d="M50 30 L40 48 L80 48 L70 30 Z" fill="#bbb" opacity="0.7" />
    <path d="M50 28 L42 8 L78 8 L70 28 Z" fill="#ccc" opacity="0.5" />
    {[30, 40, 50, 60, 70, 80, 90].map((wx, i) => (
      <circle key={i} cx={wx} cy="27" r="2" fill="#40C4FF" opacity="0.8" />
    ))}
    <line x1="15" y1="30" x2="110" y2="30" stroke="#2196F3" strokeWidth="1.5" />
  </svg>
);

const LeprechaunSprite = ({ size = 40, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={style}>
    <circle cx="20" cy="20" r="10" fill="#FFD6A5" />
    <rect x="10" y="8" width="20" height="8" rx="2" fill={COLORS.shamrock} />
    <rect x="8" y="14" width="24" height="3" rx="1" fill={COLORS.shamrock} />
    <rect x="17" y="9" width="6" height="3" rx="1" fill={COLORS.gold} />
    <circle cx="16" cy="19" r="1.5" fill="#1a1a1a" />
    <circle cx="24" cy="19" r="1.5" fill="#1a1a1a" />
    <path d="M17 24 Q20 27 23 24" stroke="#c0392b" strokeWidth="1" fill="none" />
    <path d="M14 25 Q10 30 12 35" stroke="#FFD6A5" strokeWidth="3" fill="none" />
    <path d="M26 25 Q30 30 28 35" stroke="#FFD6A5" strokeWidth="3" fill="none" />
    <rect x="12" y="30" width="16" height="8" rx="2" fill={COLORS.shamrock} />
    <ellipse cx="15" cy="39" rx="4" ry="2" fill="#1a1a1a" />
    <ellipse cx="25" cy="39" rx="4" ry="2" fill="#1a1a1a" />
  </svg>
);

// ─── REUSABLE COMPONENTS ───────────────────────────────

const CodeSnippet = ({ type, x, y }) => {
  const snippets = {
    git: { text: "git", color: COLORS.orange },
    terraform: { text: "TF", color: COLORS.emerald },
    curly: { text: "{ }", color: COLORS.pink },
    semicolon: { text: ";", color: COLORS.skyBlue },
    python: { text: "py", color: COLORS.skyBlue },
    approval: { text: "✅", color: COLORS.emerald },
    reject: { text: "❌", color: COLORS.red },
    visa: { text: "📄", color: COLORS.gold },
    stamp: { text: "📋", color: COLORS.aibTeal },
    coffee: { text: "☕", color: COLORS.orange },
    laptop: { text: "💻", color: COLORS.skyBlue },
    shamrock: { text: "☘️", color: COLORS.shamrock },
    beer: { text: "🍺", color: COLORS.gold },
    flag: { text: "🇮🇪", color: COLORS.emerald },
    music: { text: "🎵", color: COLORS.gold },
    gold: { text: "🪙", color: COLORS.gold },
    offer: { text: "📨", color: COLORS.emerald },
  };
  const s = snippets[type] || snippets.git;
  const isEmoji = s.text.length > 2 || /[\u{1F000}-\u{1FFFF}]/u.test(s.text) || ["✅", "❌", "☕", "☘️"].includes(s.text);
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: 32, height: 32, borderRadius: "50%",
      background: `radial-gradient(circle, ${s.color}44, ${s.color}22)`,
      border: `2px solid ${s.color}`, display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: isEmoji ? 16 : 11, fontWeight: "bold", color: s.color,
      fontFamily: "'Fira Code', monospace", animation: "float 2s ease-in-out infinite",
      boxShadow: `0 0 10px ${s.color}44`,
    }}>
      {s.text}
    </div>
  );
};

const BugObstacle = ({ type, x, y }) => {
  const bugs = {
    "no-budget": "💰 No Budget!",
    "too-complex": "📝 Too Complex!",
    "ask-someone": "🤷 Ask Someone Else",
    "red-tape": "🔴 Red Tape",
    "paperwork": "📄 Paperwork",
    "slow-stamp": "🐌 Processing...",
    "bug": "🐛 BUG",
    "404": "404 Not Found",
    "timeout": "⏳ Timeout",
  };
  return (
    <div style={{
      position: "absolute", left: x, top: y, padding: "4px 10px",
      background: "rgba(255,0,0,0.15)", border: "1.5px solid #ff4444", borderRadius: 6,
      color: "#ff6666", fontSize: 10, fontFamily: "'Fira Code', monospace",
      fontWeight: "bold", whiteSpace: "nowrap",
    }}>
      {bugs[type] || type}
    </div>
  );
};

const AirportSign = ({ code, name, position, flag, active, onClick }) => (
  <div onClick={active ? onClick : undefined} style={{
    position: "absolute", ...position,
    background: active ? "rgba(0,200,80,0.25)" : "rgba(0,0,0,0.6)",
    borderRadius: 8, padding: "6px 12px",
    border: active ? `2px solid ${COLORS.emerald}` : "1px solid rgba(255,255,255,0.2)",
    backdropFilter: "blur(4px)", zIndex: 25, cursor: active ? "pointer" : "default",
    boxShadow: active ? `0 0 20px ${COLORS.emerald}66` : "none",
    animation: active ? "float 1.5s ease-in-out infinite" : "none",
    transition: "all 0.5s ease",
  }}>
    <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 14, color: active ? COLORS.emerald : COLORS.gold, fontWeight: "bold", letterSpacing: 2 }}>
      {flag} {code}
    </div>
    <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 8, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>{name}</div>
    {active && <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 9, color: COLORS.emerald, marginTop: 4, textAlign: "center", animation: "blink 1.5s infinite" }}>▶ TAP TO FLY</div>}
  </div>
);

const ParticleField = ({ count = 30, color = "white" }) => {
  const particles = useRef(
    Array.from({ length: count }, () => ({
      x: Math.random() * 100, y: Math.random() * 100,
      size: Math.random() * 2 + 1, delay: Math.random() * 3, duration: Math.random() * 2 + 2,
    }))
  ).current;
  return <>{particles.map((p, i) => (
    <div key={i} style={{
      position: "absolute", left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size,
      borderRadius: "50%", background: color, opacity: 0.6,
      animation: `twinkle ${p.duration}s ease-in-out ${p.delay}s infinite`,
    }} />
  ))}</>;
};

const TerminalLine = ({ text, delay = 0, color = COLORS.emerald }) => {
  const [displayed, setDisplayed] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  useEffect(() => {
    const timeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        if (i <= text.length) { setDisplayed(text.slice(0, i)); i++; }
        else { clearInterval(interval); setTimeout(() => setShowCursor(false), 500); }
      }, 50);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, delay]);
  return (
    <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 12, color, marginBottom: 4 }}>
      <span style={{ color: COLORS.pink }}>$ </span>{displayed}
      {showCursor && <span style={{ animation: "blink 0.8s infinite" }}>▋</span>}
    </div>
  );
};

const itemNames = {
  git: { name: "Git Commit", emoji: "💻" }, terraform: { name: "Terraform", emoji: "🏗️" },
  curly: { name: "Code Block", emoji: "👩‍💻" }, semicolon: { name: "Semicolon", emoji: "✨" },
  python: { name: "Python", emoji: "🐍" }, approval: { name: "Approved!", emoji: "✅" },
  visa: { name: "Visa Doc", emoji: "📄" }, stamp: { name: "Stamp", emoji: "📋" },
  coffee: { name: "Coffee Break", emoji: "☕" }, laptop: { name: "Laptop", emoji: "💻" },
  shamrock: { name: "Shamrock", emoji: "☘️" }, beer: { name: "Guinness", emoji: "🍺" },
  flag: { name: "Irish Flag", emoji: "🇮🇪" }, music: { name: "Trad Music", emoji: "🎵" },
  gold: { name: "Leprechaun Gold", emoji: "🪙" }, offer: { name: "Job Offer!", emoji: "📨" },
};

// ─── MAIN GAME ─────────────────────────────────────────

export default function ShippingToIrelandGame() {
  const [screen, setScreen] = useState("title");
  const [score, setScore] = useState(0);
  const [items, setItems] = useState([]);
  const [obstacles, setObstacles] = useState([]);
  const [playerX, setPlayerX] = useState(180);
  const [playerY, setPlayerY] = useState(450);
  const [levelComplete, setLevelComplete] = useState(false);
  const [allCollected, setAllCollected] = useState(false);
  const [collectPopups, setCollectPopups] = useState([]);
  const [doorResults, setDoorResults] = useState({});
  const gameRef = useRef(null);

  const triggerPopup = useCallback((type, x, y) => {
    const id = Date.now() + Math.random();
    const info = itemNames[type] || { name: type, emoji: "✨" };
    setCollectPopups((prev) => [...prev, { id, name: info.name, emoji: info.emoji, x, y }]);
    setTimeout(() => setCollectPopups((prev) => prev.filter((p) => p.id !== id)), 3000);
  }, []);

  const generateLevel = useCallback((level) => {
    setLevelComplete(false);
    setAllCollected(false);
    setPlayerX(180);
    setPlayerY(450);
    setCollectPopups([]);
    setDoorResults({});

    if (level === 1) {
      setItems([
        { id: 1, type: "git", x: 50, y: 150, collected: false },
        { id: 2, type: "curly", x: 200, y: 120, collected: false },
        { id: 3, type: "python", x: 310, y: 200, collected: false },
        { id: 4, type: "coffee", x: 80, y: 320, collected: false },
        { id: 5, type: "terraform", x: 260, y: 380, collected: false },
        { id: 6, type: "laptop", x: 150, y: 250, collected: false },
      ]);
      setObstacles([
        { id: 1, type: "bug", x: 140, y: 170 },
        { id: 2, type: "404", x: 50, y: 400 },
      ]);
    } else if (level === 2) {
      setItems([
        { id: 1, type: "approval", x: 60, y: 130, collected: false },
        { id: 2, type: "approval", x: 280, y: 100, collected: false },
        { id: 3, type: "approval", x: 180, y: 250, collected: false },
        { id: 4, type: "approval", x: 320, y: 350, collected: false },
        { id: 5, type: "approval", x: 70, y: 420, collected: false },
      ]);
      setObstacles([
        { id: 1, type: "no-budget", x: 150, y: 150 },
        { id: 2, type: "too-complex", x: 50, y: 280 },
        { id: 3, type: "ask-someone", x: 240, y: 300 },
        { id: 4, type: "red-tape", x: 130, y: 450 },
      ]);
    } else if (level === 3) {
      setItems([
        { id: 1, type: "curly", x: 60, y: 140, collected: false },
        { id: 2, type: "terraform", x: 220, y: 100, collected: false },
        { id: 3, type: "git", x: 320, y: 200, collected: false },
        { id: 4, type: "python", x: 100, y: 300, collected: false },
        { id: 5, type: "offer", x: 200, y: 420, collected: false, locked: true },
      ]);
      setObstacles([
        { id: 1, type: "timeout", x: 160, y: 180 },
        { id: 2, type: "bug", x: 260, y: 320 },
      ]);
    } else if (level === 4) {
      setItems([
        { id: 1, type: "visa", x: 80, y: 130, collected: false },
        { id: 2, type: "stamp", x: 250, y: 100, collected: false },
        { id: 3, type: "visa", x: 320, y: 250, collected: false },
        { id: 4, type: "stamp", x: 100, y: 350, collected: false },
        { id: 5, type: "visa", x: 270, y: 400, collected: false },
      ]);
      setObstacles([
        { id: 1, type: "red-tape", x: 170, y: 180 },
        { id: 2, type: "paperwork", x: 60, y: 250 },
        { id: 3, type: "slow-stamp", x: 200, y: 330 },
      ]);
    } else if (level === 5) {
      setItems([
        { id: 1, type: "coffee", x: 100, y: 200, collected: false },
        { id: 2, type: "laptop", x: 250, y: 150, collected: false },
        { id: 3, type: "flag", x: 300, y: 300, collected: false },
      ]);
      setObstacles([]);
    } else if (level === 6) {
      setItems([
        { id: 1, type: "shamrock", x: 50, y: 140, collected: false },
        { id: 2, type: "beer", x: 200, y: 100, collected: false },
        { id: 3, type: "shamrock", x: 320, y: 180, collected: false },
        { id: 4, type: "music", x: 80, y: 300, collected: false },
        { id: 5, type: "gold", x: 270, y: 350, collected: false },
        { id: 6, type: "shamrock", x: 150, y: 420, collected: false },
        { id: 7, type: "flag", x: 330, y: 440, collected: false },
        { id: 8, type: "beer", x: 60, y: 480, collected: false },
      ]);
      setObstacles([]);
    }
  }, []);

  const handleGameClick = useCallback((e) => {
    if (levelComplete) return;
    const rect = gameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX || e.touches?.[0]?.clientX) - rect.left;
    const y = (e.clientY || e.touches?.[0]?.clientY) - rect.top;
    const scaleX = GAME_WIDTH / rect.width;
    const scaleY = GAME_HEIGHT / rect.height;
    setPlayerX(Math.max(0, Math.min(GAME_WIDTH - 50, x * scaleX - 25)));
    setPlayerY(Math.max(0, Math.min(GAME_HEIGHT - 60, y * scaleY - 30)));
  }, [levelComplete]);

  useEffect(() => {
    if (screen.startsWith("level")) {
      const check = () => {
        setItems((prev) => {
          let newScore = 0;
          const newlyCollected = [];
          const updated = prev.map((item) => {
            if (item.collected || item.locked) return item;
            const dx = playerX + 25 - (item.x + 16);
            const dy = playerY + 30 - (item.y + 16);
            if (Math.sqrt(dx * dx + dy * dy) < 35) {
              newScore++;
              newlyCollected.push(item);
              return { ...item, collected: true };
            }
            return item;
          });
          // Unlock locked items when all non-locked items are collected
          const unlocked = updated.map((item) => {
            if (item.locked && updated.filter((i) => !i.locked).every((i) => i.collected)) {
              return { ...item, locked: false };
            }
            return item;
          });
          if (newScore > 0) {
            setScore((s) => s + newScore * 10);
            newlyCollected.forEach((item) => triggerPopup(item.type, item.x, item.y));
          }
          if (unlocked.every((i) => i.collected) && !allCollected && !levelComplete) {
            setAllCollected(true);
          }
          return unlocked;
        });
      };
      const interval = setInterval(check, 100);
      return () => clearInterval(interval);
    }
  }, [playerX, playerY, screen, levelComplete, allCollected]);

  const getLevelBg = (level) => {
    const bgs = {
      level1: `linear-gradient(180deg, ${COLORS.aibNavy} 0%, #1a3a5c 50%, #2a4a6c 100%)`,
      level2: `linear-gradient(180deg, #37474F 0%, #455A64 40%, #546E7A 100%)`,
      level3: `linear-gradient(180deg, ${COLORS.aibNavy} 0%, #0D47A1 50%, #1565C0 100%)`,
      level4: `linear-gradient(180deg, #4E342E 0%, #5D4037 40%, #6D4C41 100%)`,
      level5: `linear-gradient(180deg, #0d47a1 0%, #1565c0 30%, #42a5f5 60%, #90caf9 100%)`,
      level6: `linear-gradient(180deg, #1B5E20 0%, #2E7D32 30%, #388E3C 60%, #4CAF50 100%)`,
    };
    return bgs[level] || COLORS.darkBg;
  };

  // ─── SHARED RENDER HELPERS ───────────────────────────

  const renderHeader = (title, subtitle, levelNum) => (
    <div style={{
      position: "absolute", top: 0, left: 0, right: 0, padding: "10px 16px",
      display: "flex", justifyContent: "space-between", alignItems: "center",
      background: "rgba(0,0,0,0.4)", backdropFilter: "blur(5px)", zIndex: 20,
    }}>
      <div>
        <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 10, color: COLORS.gold, letterSpacing: 2 }}>
          {levelNum === "BONUS" ? "🍀 BONUS" : `LEVEL ${levelNum}`}
        </div>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 13, color: "white" }}>{title}</div>
      </div>
      <div style={{ textAlign: "right" }}>
        <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 18, color: COLORS.gold }}>{score}</div>
        <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 9, color: "rgba(255,255,255,0.6)" }}>
          {items.filter((i) => i.collected).length}/{items.length}
        </div>
      </div>
    </div>
  );

  const renderPopups = () => (
    <>{collectPopups.map((p) => (
      <div key={p.id} style={{
        position: "absolute", left: p.x, top: p.y, zIndex: 60, pointerEvents: "none",
        animation: "collectPop 3s ease-out forwards",
      }}>
        <div style={{
          background: "rgba(0,0,0,0.75)", borderRadius: 12, padding: "6px 14px",
          border: `1.5px solid ${COLORS.gold}`, whiteSpace: "nowrap", boxShadow: `0 0 16px ${COLORS.gold}44`,
        }}>
          <span style={{ fontSize: 16, marginRight: 4 }}>{p.emoji}</span>
          <span style={{ fontFamily: "'Fira Code', monospace", fontSize: 12, color: COLORS.gold, fontWeight: "bold" }}>{p.name}</span>
          <span style={{ fontFamily: "'Fira Code', monospace", fontSize: 11, color: COLORS.emerald, marginLeft: 6 }}>+10</span>
        </div>
      </div>
    ))}</>
  );

  const renderComplete = (nextScreen, message, btnText = "Continue →") => (
    <div style={{
      position: "absolute", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex",
      flexDirection: "column", alignItems: "center", justifyContent: "center",
      zIndex: 50, animation: "fadeIn 0.5s ease-out", backdropFilter: "blur(4px)",
    }}>
      <div style={{ fontSize: 40, marginBottom: 8 }}>✨</div>
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: COLORS.gold, marginBottom: 8 }}>
        {screen === "level6" ? "Happy St. Patrick's Day!" : "Level Complete!"}
      </div>
      <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 13, color: COLORS.cream, marginBottom: 20, textAlign: "center", padding: "0 20px", whiteSpace: "pre-line" }}>
        {message}
      </div>
      <button onClick={() => {
        if (nextScreen === "ending" || nextScreen === "stpatending") { setScreen(nextScreen); }
        else { const num = parseInt(nextScreen.replace("level", "")); generateLevel(num); setScreen(nextScreen); }
      }} style={{
        background: `linear-gradient(135deg, ${COLORS.emerald}, ${COLORS.skyBlue})`,
        border: "none", color: "white", padding: "10px 28px", borderRadius: 25,
        fontFamily: "'Fira Code', monospace", fontSize: 13, cursor: "pointer",
      }}>
        {btnText}
      </button>
    </div>
  );

  const renderPlayer = (size = 50, celebrating = false) => (
    <div style={{
      position: "absolute", left: playerX, top: playerY,
      transition: "all 0.3s ease-out", zIndex: 10,
    }}>
      <NehaSprite size={size} celebrating={celebrating} />
    </div>
  );

  const renderItems = () => (
    <>{items.map((item) => {
      if (item.collected) return null;
      if (item.locked) return (
        <div key={item.id} style={{
          position: "absolute", left: item.x, top: item.y, width: 32, height: 32, borderRadius: "50%",
          background: "rgba(255,255,255,0.05)", border: "2px dashed rgba(255,255,255,0.2)",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14,
        }}>
          🔒
        </div>
      );
      return <CodeSnippet key={item.id} type={item.type} x={item.x} y={item.y} />;
    })}</>
  );

  const renderObstacles = () => (
    <>{obstacles.map((obs) => <BugObstacle key={obs.id} type={obs.type} x={obs.x} y={obs.y} />)}</>
  );

  const completeLevel = (e) => {
    if (e) e.stopPropagation();
    setLevelComplete(true);
  };

  // ─── SCREENS ─────────────────────────────────────────

  const renderTitle = () => (
    <div style={{
      width: "100%", height: "100%",
      background: `radial-gradient(ellipse at 50% 30%, ${COLORS.aibNavy}, ${COLORS.darkBg})`,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden", cursor: "pointer",
    }} onClick={() => setScreen("intro")}>
      <ParticleField count={40} color={COLORS.gold} />
      <div style={{ position: "relative", zIndex: 10, textAlign: "center" }}>
        <div style={{ fontSize: 12, color: COLORS.aibTeal, fontFamily: "'Fira Code', monospace", marginBottom: 8, letterSpacing: 4 }}>
          A GAME FOR
        </div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 34, color: COLORS.cream, margin: "0 0 4px", textShadow: `0 0 30px ${COLORS.gold}66`, lineHeight: 1.1 }}>
          Princess
        </h1>
        <h1 style={{ fontFamily: "'Fira Code', monospace", fontSize: 20, color: COLORS.pink, margin: "0 0 16px", textShadow: `0 0 20px ${COLORS.pink}44` }}>
          CodeQueen
        </h1>
        <div style={{ margin: "16px 0" }}><NehaSprite size={70} /></div>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, color: COLORS.lavender, fontStyle: "italic" }}>
          The Great Shipping to Ireland
        </div>
        <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 10, color: COLORS.aibTeal, marginTop: 6 }}>
          🇮🇳 → 🇮🇪
        </div>
        <div style={{ marginTop: 30, color: COLORS.gold, fontSize: 13, fontFamily: "'Fira Code', monospace", animation: "blink 1.5s infinite" }}>
          [ tap to start ]
        </div>
      </div>
    </div>
  );

  const renderIntro = () => (
    <div style={{
      width: "100%", height: "100%", background: "#0d1117",
      display: "flex", flexDirection: "column", justifyContent: "center", padding: 24,
      position: "relative", overflow: "hidden",
    }}>
      <div style={{ background: "#161b22", borderRadius: 8, padding: 16, border: "1px solid #30363d", boxShadow: "0 8px 32px rgba(0,0,0,0.4)" }}>
        <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f57" }} />
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#febc2e" }} />
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28c840" }} />
        </div>
        <TerminalLine text="ssh fabio@aib.prod" delay={200} />
        <TerminalLine text="grep --talent contractors/" delay={1200} color={COLORS.cream} />
        <TerminalLine text="MATCH: neha@accenture → skill:exceptional" delay={2400} color={COLORS.gold} />
        <TerminalLine text="plan: hire --sponsor-visa --convince-everyone" delay={3800} />
        <TerminalLine text="echo 'Challenge accepted.'" delay={5200} color={COLORS.pink} />
        <TerminalLine text="deploy neha --from=india --to=ireland" delay={6600} color={COLORS.emerald} />
      </div>
      <div style={{
        marginTop: 20, textAlign: "center", color: COLORS.cream,
        fontFamily: "'Playfair Display', serif", fontSize: 15, opacity: 0,
        animation: "fadeIn 1s ease-out 8s forwards",
      }}>
        This is the story of how you got shipped.
      </div>
      <div style={{ marginTop: 16, textAlign: "center", opacity: 0, animation: "fadeIn 1s ease-out 9s forwards" }}>
        <button onClick={() => { generateLevel(1); setScreen("level1"); }} style={{
          background: `linear-gradient(135deg, ${COLORS.orange}, ${COLORS.pink})`,
          border: "none", color: "white", padding: "12px 32px", borderRadius: 25,
          fontFamily: "'Fira Code', monospace", fontSize: 14, cursor: "pointer",
        }}>
          Let's Go! 🚀
        </button>
      </div>
    </div>
  );

  // LEVEL 1: The Contractor
  const renderLevel1 = () => (
    <div ref={gameRef} style={{ width: "100%", height: "100%", background: getLevelBg("level1"), position: "relative", overflow: "hidden", cursor: "pointer" }}
      onClick={handleGameClick} onTouchStart={handleGameClick}>
      {renderHeader("The Contractor", "Show your skills, Neha!", 1)}
      {/* Office floor */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 60, background: "linear-gradient(180deg, #263238, #1a2327)" }} />
      {/* Desk shapes */}
      {[60, 180, 300].map((dx, i) => (
        <div key={i} style={{ position: "absolute", bottom: 60, left: dx, width: 70, height: 30, background: "#5D4037", borderRadius: "4px 4px 0 0", opacity: 0.4 }} />
      ))}
      {/* Accenture & AIB labels */}
      <div style={{ position: "absolute", top: 70, left: 10, fontFamily: "'Fira Code', monospace", fontSize: 10, color: COLORS.accenturePurple, opacity: 0.6 }}>
        📋 Accenture Contractor
      </div>
      <div style={{ position: "absolute", top: 70, right: 10, fontFamily: "'Fira Code', monospace", fontSize: 10, color: COLORS.aibTeal, opacity: 0.6 }}>
        🏦 AIB Office
      </div>
      {/* Speech bubble from Fabio */}
      <div style={{ position: "absolute", top: 90, right: 15, background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: "6px 10px", border: "1px solid rgba(255,255,255,0.2)" }}>
        <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 9, color: COLORS.cream, fontStyle: "italic" }}>
          "This one's different..." 👀
        </div>
        <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 8, color: COLORS.aibTeal, marginTop: 2 }}>— Fabio</div>
      </div>
      {renderItems()}
      {renderObstacles()}
      {renderPlayer()}
      {!items.some((i) => i.collected) && (
        <div style={{ position: "absolute", bottom: 80, left: 0, right: 0, textAlign: "center", color: "rgba(255,255,255,0.85)", fontFamily: "'Fira Code', monospace", fontSize: 11, animation: "blink 2s infinite", lineHeight: 1.6 }}>
          Collect all code items to prove your skills! 👩‍💻<br />
          <span style={{ fontSize: 10, opacity: 0.6 }}>tap anywhere to move</span>
        </div>
      )}
      {allCollected && !levelComplete && (
        <div style={{ position: "absolute", bottom: 80, left: 0, right: 0, textAlign: "center" }}>
          <button onClick={completeLevel} style={{
            background: `linear-gradient(135deg, ${COLORS.emerald}, ${COLORS.aibTeal})`,
            border: "none", color: "white", padding: "10px 24px", borderRadius: 25,
            fontFamily: "'Fira Code', monospace", fontSize: 12, cursor: "pointer",
            animation: "float 1.5s ease-in-out infinite", boxShadow: `0 0 20px ${COLORS.emerald}44`,
          }}>
            ✨ Skills Proven! Continue →
          </button>
        </div>
      )}
      {renderPopups()}
      {levelComplete && renderComplete("level2", "Fabio noticed your talent! 👀\nTime for the hard part...\nConvincing AIB to sponsor a visa.")}
    </div>
  );

  // LEVEL 2: Visa Sponsorship
  const renderLevel2 = () => (
    <div ref={gameRef} style={{ width: "100%", height: "100%", background: getLevelBg("level2"), position: "relative", overflow: "hidden", cursor: "pointer" }}
      onClick={handleGameClick} onTouchStart={handleGameClick}>
      {renderHeader("Visa Sponsorship", "Collect all approvals!", 2)}
      {/* Office doors */}
      {[{ x: 30, y: 100, label: "VP" }, { x: 250, y: 80, label: "HR" }, { x: 150, y: 230, label: "Legal" }, { x: 300, y: 320, label: "Finance" }, { x: 50, y: 400, label: "Director" }].map((d, i) => (
        <div key={i} style={{ position: "absolute", left: d.x, top: d.y }}>
          <div style={{ width: 35, height: 50, background: "#795548", borderRadius: "3px 3px 0 0", border: "1px solid #5D4037" }}>
            <div style={{ width: 4, height: 4, background: COLORS.gold, borderRadius: "50%", position: "absolute", right: 5, top: 24 }} />
          </div>
          <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 7, color: "rgba(255,255,255,0.5)", textAlign: "center", marginTop: 2 }}>{d.label}</div>
        </div>
      ))}
      {/* Fabio speech */}
      <div style={{ position: "absolute", top: 70, left: "50%", transform: "translateX(-50%)", background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: "4px 10px", whiteSpace: "nowrap" }}>
        <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 9, color: COLORS.gold }}>
          Fabio: "Trust me, she's worth it!" 🏃
        </div>
      </div>
      {renderItems()}
      {renderObstacles()}
      {renderPlayer()}
      {allCollected && !levelComplete && (
        <div style={{ position: "absolute", bottom: 80, left: 0, right: 0, textAlign: "center" }}>
          <button onClick={completeLevel} style={{
            background: `linear-gradient(135deg, ${COLORS.emerald}, ${COLORS.aibTeal})`,
            border: "none", color: "white", padding: "10px 24px", borderRadius: 25,
            fontFamily: "'Fira Code', monospace", fontSize: 12, cursor: "pointer",
            animation: "float 1.5s ease-in-out infinite", boxShadow: `0 0 20px ${COLORS.emerald}44`,
          }}>
            ✅ All Approvals Collected!
          </button>
        </div>
      )}
      {renderPopups()}
      {levelComplete && renderComplete("level3", "VISA SPONSORSHIP APPROVED! 🎉\nEvery door said yes (eventually).\nNow... time for the interview.")}
    </div>
  );

  // LEVEL 3: The Interview
  const renderLevel3 = () => (
    <div ref={gameRef} style={{ width: "100%", height: "100%", background: getLevelBg("level3"), position: "relative", overflow: "hidden", cursor: "pointer" }}
      onClick={handleGameClick} onTouchStart={handleGameClick}>
      {renderHeader("The Interview", "Prove you're the CodeQueen!", 3)}
      {/* Interview room */}
      <div style={{ position: "absolute", top: 70, left: "50%", transform: "translateX(-50%)", background: "rgba(255,255,255,0.08)", borderRadius: 10, padding: "6px 14px", border: "1px solid rgba(255,255,255,0.15)" }}>
        <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 9, color: COLORS.emerald }}>
          📧 HR sent the interview link...
        </div>
      </div>
      {/* Screen / whiteboard */}
      <div style={{ position: "absolute", top: 100, left: 30, right: 30, height: 35, background: "rgba(255,255,255,0.05)", borderRadius: 4, border: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontFamily: "'Fira Code', monospace", fontSize: 10, color: COLORS.skyBlue }}>
          function proveYourWorth() {"{ /* ace it */ }"}
        </span>
      </div>
      {renderItems()}
      {renderObstacles()}
      {renderPlayer()}
      {allCollected && !levelComplete && (
        <div style={{ position: "absolute", bottom: 80, left: 0, right: 0, textAlign: "center" }}>
          <button onClick={completeLevel} style={{
            background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.orange})`,
            border: "none", color: "white", padding: "10px 24px", borderRadius: 25,
            fontFamily: "'Fira Code', monospace", fontSize: 12, cursor: "pointer",
            animation: "float 1.5s ease-in-out infinite", boxShadow: `0 0 20px ${COLORS.gold}44`,
          }}>
            📨 Accept Job Offer!
          </button>
        </div>
      )}
      {renderPopups()}
      {levelComplete && renderComplete("level4", "OFFER ACCEPTED! 🎉👑\nThe CodeQueen proved herself.\nNow... the visa paperwork begins.")}
    </div>
  );

  // LEVEL 4: The Visa
  const renderLevel4 = () => (
    <div ref={gameRef} style={{ width: "100%", height: "100%", background: getLevelBg("level4"), position: "relative", overflow: "hidden", cursor: "pointer" }}
      onClick={handleGameClick} onTouchStart={handleGameClick}>
      {renderHeader("The Visa", "Navigate the bureaucracy!", 4)}
      {/* Embassy / immigration vibe */}
      <div style={{ position: "absolute", top: 70, left: "50%", transform: "translateX(-50%)", background: "rgba(255,255,255,0.08)", borderRadius: 10, padding: "6px 14px" }}>
        <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 9, color: COLORS.gold }}>
          🏛️ Immigration Office — Collect all stamps!
        </div>
      </div>
      {/* Queue barriers */}
      {[150, 250, 350].map((qy, i) => (
        <div key={i} style={{ position: "absolute", left: 80, top: qy, width: 240, height: 2, background: "rgba(255,215,0,0.15)" }} />
      ))}
      {renderItems()}
      {renderObstacles()}
      {renderPlayer()}
      {allCollected && !levelComplete && (
        <div style={{ position: "absolute", bottom: 80, left: 0, right: 0, textAlign: "center" }}>
          <button onClick={completeLevel} style={{
            background: `linear-gradient(135deg, ${COLORS.emerald}, ${COLORS.shamrock})`,
            border: "none", color: "white", padding: "10px 24px", borderRadius: 25,
            fontFamily: "'Fira Code', monospace", fontSize: 12, cursor: "pointer",
            animation: "float 1.5s ease-in-out infinite", boxShadow: `0 0 20px ${COLORS.emerald}44`,
          }}>
            🛂 VISA APPROVED!
          </button>
        </div>
      )}
      {renderPopups()}
      {levelComplete && renderComplete("level5", "VISA GRANTED! 🛂✅\nAll the paperwork is done.\nTime to fly to Dublin! ✈️")}
    </div>
  );

  // LEVEL 5: Landing in Dublin
  const renderLevel5 = () => (
    <div ref={gameRef} style={{ width: "100%", height: "100%", background: getLevelBg("level5"), position: "relative", overflow: "hidden", cursor: "pointer" }}
      onClick={handleGameClick} onTouchStart={handleGameClick}>
      {renderHeader("Landing in Dublin", "You're almost home!", 5)}
      <AirportSign code="DUB" name="Dublin Airport" flag="🇮🇪" position={{ top: 70, right: 10 }}
        active={allCollected && !levelComplete} onClick={completeLevel} />
      <AirportSign code="BLR" name="Kempegowda Int'l" flag="🇮🇳" position={{ bottom: 90, left: 10 }} />
      {/* Flight path */}
      <svg style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }} viewBox="0 0 400 600">
        <path d="M60 520 Q200 300 350 80" stroke="rgba(255,255,255,0.1)" strokeWidth="2" strokeDasharray="8 6" fill="none" />
      </svg>
      {/* Clouds */}
      {[{ x: "10%", y: "25%", w: 80 }, { x: "60%", y: "18%", w: 100 }, { x: "30%", y: "50%", w: 70 }, { x: "75%", y: "60%", w: 60 }].map((c, i) => (
        <div key={i} style={{ position: "absolute", left: c.x, top: c.y, width: c.w, height: c.w * 0.5, background: "rgba(255,255,255,0.2)", borderRadius: "50%", filter: "blur(4px)" }} />
      ))}
      {/* Irish hills at bottom */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 80 }}>
        <svg width="100%" height="80" viewBox="0 0 400 80" preserveAspectRatio="none">
          <path d="M0 40 Q50 10 100 35 Q150 60 200 25 Q250 0 300 35 Q350 50 400 20 L400 80 L0 80 Z" fill="#2e7d32" />
          <path d="M0 60 Q80 35 160 55 Q240 75 320 45 Q360 35 400 50 L400 80 L0 80 Z" fill="#1b5e20" />
        </svg>
      </div>
      {/* Fabio waiting */}
      <div style={{ position: "absolute", top: 110, right: 60 }}>
        <FabioSprite size={40} holdingSign={true} />
      </div>
      {renderItems()}
      {/* Plane + Neha */}
      <div style={{ position: "absolute", left: playerX - 35, top: playerY + 15, transition: "all 0.3s ease-out", zIndex: 8 }}>
        <PlaneSprite size={120} />
      </div>
      <div style={{ position: "absolute", left: playerX, top: playerY - 30, transition: "all 0.3s ease-out", zIndex: 10 }}>
        <NehaSprite size={45} />
      </div>
      {renderPopups()}
      {levelComplete && renderComplete("ending", "LANDED! 🛬🇮🇪\nFabio is waiting with a sign:\n\"Welcome Neha! Shipped to Production\"\n\nYou made it, Princess.")}
    </div>
  );

  // ENDING
  const renderEnding = () => (
    <div style={{
      width: "100%", height: "100%",
      background: `radial-gradient(ellipse at 50% 40%, ${COLORS.aibNavy}, ${COLORS.darkBg})`,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden",
    }}>
      <ParticleField count={50} color={COLORS.gold} />
      <div style={{ position: "relative", zIndex: 10, textAlign: "center", padding: "0 30px" }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 12, marginBottom: 20, animation: "fadeInUp 1s ease-out" }}>
          <FabioSprite size={55} holdingSign={false} />
          <NehaSprite size={65} />
        </div>
        <div style={{
          background: "rgba(255,255,255,0.08)", borderRadius: 12, padding: "14px 20px", marginBottom: 20,
          border: `1px solid ${COLORS.gold}33`, animation: "fadeIn 1s ease-out 0.5s both",
        }}>
          <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 10, color: COLORS.emerald, marginBottom: 4 }}>deploy neha --status=SUCCESS ✅</div>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, color: COLORS.gold }}>Welcome to Ireland</div>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 13, color: COLORS.cream }}>Princess Neha 👑</div>
          <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 10, color: COLORS.emerald, marginTop: 6 }}>Score: {score} | Status: Shipped 🇮🇪</div>
        </div>
        <div style={{ animation: "fadeIn 1.5s ease-out 1.5s both" }}>
          <div style={{ width: 40, height: 1, background: `linear-gradient(to right, transparent, ${COLORS.gold}, transparent)`, margin: "0 auto 14px" }} />
          <div style={{
            fontFamily: "'Playfair Display', serif", fontSize: 19, color: COLORS.cream,
            lineHeight: 1.6, fontStyle: "italic", textShadow: `0 0 30px ${COLORS.gold}22`,
          }}>
            "There is only one secret<br />to happiness: give love,<br />receive love, and carry it<br />with you wherever you go."
          </div>
          <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 12, color: COLORS.lavender, marginTop: 14, opacity: 0.8 }}>
            — always in your corner, Fabio ❤️
          </div>
        </div>
        <button onClick={() => { generateLevel(6); setScreen("level6"); }} style={{
          marginTop: 24, background: `linear-gradient(135deg, ${COLORS.shamrock}, ${COLORS.emerald})`,
          border: "none", color: "white", padding: "10px 24px", borderRadius: 25,
          fontFamily: "'Fira Code', monospace", fontSize: 12, cursor: "pointer",
          animation: "fadeIn 1s ease-out 4s both",
          boxShadow: `0 0 20px ${COLORS.shamrock}44`,
        }}>
          Wait... there's more! 🍀
        </button>
      </div>
    </div>
  );

  // BONUS: St Patrick's Day
  const renderLevel6 = () => (
    <div ref={gameRef} style={{ width: "100%", height: "100%", background: getLevelBg("level6"), position: "relative", overflow: "hidden", cursor: "pointer" }}
      onClick={handleGameClick} onTouchStart={handleGameClick}>
      {renderHeader("St. Patrick's Day!", "Celebrate in Dublin!", "BONUS")}
      {/* Parade decorations */}
      <div style={{ position: "absolute", top: 65, left: 0, right: 0, height: 4, background: `repeating-linear-gradient(90deg, ${COLORS.emerald} 0px, ${COLORS.emerald} 20px, ${COLORS.gold} 20px, ${COLORS.gold} 40px, ${COLORS.orange} 40px, ${COLORS.orange} 60px)`, opacity: 0.4 }} />
      {/* Buildings */}
      {[
        { x: 0, w: 50, h: 180, c: "#2E7D32" }, { x: 60, w: 40, h: 150, c: "#388E3C" },
        { x: 300, w: 55, h: 200, c: "#1B5E20" }, { x: 360, w: 40, h: 160, c: "#2E7D32" },
      ].map((b, i) => (
        <div key={i} style={{ position: "absolute", bottom: 60, left: b.x, width: b.w, height: b.h, background: b.c, opacity: 0.25, borderRadius: "4px 4px 0 0" }} />
      ))}
      {/* Parade street */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 60, background: "#37474F" }} />
      <div style={{ position: "absolute", bottom: 58, left: 0, right: 0, height: 3, background: COLORS.gold, opacity: 0.3 }} />
      {/* Irish flag bunting */}
      {[80, 200, 320].map((bx, i) => (
        <div key={i} style={{ position: "absolute", top: 75, left: bx }}>
          {[COLORS.emerald, COLORS.white, COLORS.orange].map((fc, j) => (
            <div key={j} style={{ display: "inline-block", width: 12, height: 16, background: fc, opacity: 0.5, clipPath: "polygon(0 0, 100% 0, 50% 100%)", margin: "0 1px" }} />
          ))}
        </div>
      ))}
      {/* Music notes floating */}
      {["🎵", "🎶", "🎻", "🪈"].map((n, i) => (
        <div key={i} style={{ position: "absolute", left: `${20 + i * 25}%`, top: `${15 + i * 8}%`, fontSize: 18, opacity: 0.3, animation: `float ${2 + i * 0.5}s ease-in-out infinite` }}>
          {n}
        </div>
      ))}
      {/* Leprechaun */}
      <div style={{ position: "absolute", left: 320, top: 380, animation: "float 3s ease-in-out infinite" }}>
        <LeprechaunSprite size={35} />
      </div>
      <div style={{ position: "absolute", left: 50, top: 180, animation: "float 2.5s ease-in-out 1s infinite" }}>
        <LeprechaunSprite size={30} />
      </div>
      {renderItems()}
      {renderPlayer(50, true)}
      {allCollected && !levelComplete && (
        <div style={{ position: "absolute", bottom: 80, left: 0, right: 0, textAlign: "center" }}>
          <button onClick={completeLevel} style={{
            background: `linear-gradient(135deg, ${COLORS.shamrock}, ${COLORS.gold})`,
            border: "none", color: "white", padding: "10px 24px", borderRadius: 25,
            fontFamily: "'Fira Code', monospace", fontSize: 12, cursor: "pointer",
            animation: "float 1.5s ease-in-out infinite", boxShadow: `0 0 20px ${COLORS.shamrock}44`,
          }}>
            ☘️ Happy St. Patrick's Day!
          </button>
        </div>
      )}
      {renderPopups()}
      {levelComplete && renderComplete("stpatending", "Sláinte! 🍻☘️\nYour first St. Patrick's Day in Dublin!\nThe parade was magical.", "🍀 Finish")}
    </div>
  );

  // St Patrick's ending
  const renderStPatEnding = () => (
    <div style={{
      width: "100%", height: "100%",
      background: `radial-gradient(ellipse at 50% 40%, #1B5E20, ${COLORS.darkBg})`,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden",
    }}>
      <ParticleField count={40} color={COLORS.shamrock} />
      <ParticleField count={20} color={COLORS.gold} />
      <div style={{ position: "relative", zIndex: 10, textAlign: "center", padding: "0 30px" }}>
        <div style={{ fontSize: 50, marginBottom: 12, animation: "fadeInUp 1s ease-out" }}>☘️</div>
        <div style={{
          fontFamily: "'Playfair Display', serif", fontSize: 24, color: COLORS.gold,
          marginBottom: 8, animation: "fadeIn 1s ease-out 0.5s both",
        }}>
          Happy St. Patrick's Day
        </div>
        <div style={{
          fontFamily: "'Playfair Display', serif", fontSize: 18, color: COLORS.cream,
          marginBottom: 20, animation: "fadeIn 1s ease-out 1s both",
        }}>
          Princess Neha! ☀️
        </div>
        <div style={{
          fontFamily: "'Fira Code', monospace", fontSize: 11, color: COLORS.shamrock,
          animation: "fadeIn 1s ease-out 1.5s both", lineHeight: 1.8,
        }}>
          From India 🇮🇳 to Ireland 🇮🇪<br />
          From contractor to CodeQueen 👑<br />
          From stranger to family 💚<br />
        </div>
        <div style={{
          fontFamily: "'Fira Code', monospace", fontSize: 12, color: COLORS.lavender,
          marginTop: 20, opacity: 0.8, animation: "fadeIn 1s ease-out 2.5s both",
        }}>
          — always in your corner, Fabio ☘️
        </div>
        <div style={{
          fontFamily: "'Fira Code', monospace", fontSize: 11, color: COLORS.gold,
          marginTop: 16, animation: "fadeIn 1s ease-out 3.5s both",
        }}>
          Final Score: {score} 🏆
        </div>
        <button onClick={() => { setScore(0); setScreen("title"); }} style={{
          marginTop: 24, background: "transparent", border: `1px solid ${COLORS.gold}44`,
          color: COLORS.gold, padding: "8px 24px", borderRadius: 20,
          fontFamily: "'Fira Code', monospace", fontSize: 11, cursor: "pointer",
          animation: "fadeIn 1s ease-out 4s both",
        }}>
          Play Again 🎮
        </button>
      </div>
    </div>
  );

  return (
    <div style={{
      width: "100%", maxWidth: 420, margin: "0 auto", aspectRatio: "2/3",
      borderRadius: 16, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
      position: "relative", fontFamily: "sans-serif", userSelect: "none", WebkitUserSelect: "none",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Fira+Code:wght@400;600&display=swap');
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        @keyframes blink { 0%, 50%, 100% { opacity: 1; } 25%, 75% { opacity: 0; } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes twinkle { 0%, 100% { opacity: 0.3; transform: scale(1); } 50% { opacity: 1; transform: scale(1.3); } }
        @keyframes collectPop {
          0% { opacity: 0; transform: translate(-50%, 0) scale(0.5); }
          10% { opacity: 1; transform: translate(-50%, -10px) scale(1.1); }
          20% { transform: translate(-50%, -15px) scale(1); }
          70% { opacity: 1; transform: translate(-50%, -20px) scale(1); }
          100% { opacity: 0; transform: translate(-50%, -50px) scale(0.8); }
        }
      `}</style>
      {screen === "title" && renderTitle()}
      {screen === "intro" && renderIntro()}
      {screen === "level1" && renderLevel1()}
      {screen === "level2" && renderLevel2()}
      {screen === "level3" && renderLevel3()}
      {screen === "level4" && renderLevel4()}
      {screen === "level5" && renderLevel5()}
      {screen === "ending" && renderEnding()}
      {screen === "level6" && renderLevel6()}
      {screen === "stpatending" && renderStPatEnding()}
    </div>
  );
}
