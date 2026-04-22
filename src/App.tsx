import { useState, useEffect, useRef } from "react";

const COMPONENTS = {
  cpu: {
    label: "PROCESOR",
    icon: "⬡",
    items: [
      { id: "r5-7600x", name: "AMD Ryzen 5 7600X", price: 849, socket: "AM5", tdp: 105, tier: "mid" },
      { id: "r7-7700x", name: "AMD Ryzen 7 7700X", price: 1199, socket: "AM5", tdp: 105, tier: "high" },
      { id: "r9-7900x", name: "AMD Ryzen 9 7900X", price: 1649, socket: "AM5", tdp: 170, tier: "ultra" },
      { id: "i5-13600k", name: "Intel Core i5-13600K", price: 999, socket: "LGA1700", tdp: 125, tier: "mid" },
      { id: "i7-13700k", name: "Intel Core i7-13700K", price: 1399, socket: "LGA1700", tdp: 125, tier: "high" },
      { id: "i9-13900k", name: "Intel Core i9-13900K", price: 2199, socket: "LGA1700", tdp: 253, tier: "ultra" },
    ],
  },
  motherboard: {
    label: "PŁYTA GŁÓWNA",
    icon: "▦",
    items: [
      { id: "b650-asus", name: "ASUS Prime B650-Plus", price: 699, socket: "AM5", memType: "DDR5", tier: "mid" },
      { id: "x670-msi", name: "MSI MEG X670E ACE", price: 1899, socket: "AM5", memType: "DDR5", tier: "ultra" },
      { id: "b760-gigabyte", name: "Gigabyte B760M DS3H", price: 499, socket: "LGA1700", memType: "DDR4", tier: "mid" },
      { id: "z790-asus", name: "ASUS ROG Strix Z790-F", price: 1799, socket: "LGA1700", memType: "DDR5", tier: "ultra" },
      { id: "b650-msi", name: "MSI Pro B650-P WiFi", price: 599, socket: "AM5", memType: "DDR5", tier: "mid" },
      { id: "z690-asrock", name: "ASRock Z690 Pro RS", price: 799, socket: "LGA1700", memType: "DDR4", tier: "high" },
    ],
  },
  ram: {
    label: "PAMIĘĆ RAM",
    icon: "▬",
    items: [
      { id: "16-ddr4", name: "16GB DDR4-3600 Kingston", price: 199, memType: "DDR4", tier: "mid" },
      { id: "32-ddr4", name: "32GB DDR4-3600 G.Skill", price: 349, memType: "DDR4", tier: "high" },
      { id: "16-ddr5", name: "16GB DDR5-5600 Corsair", price: 299, memType: "DDR5", tier: "mid" },
      { id: "32-ddr5", name: "32GB DDR5-5600 G.Skill", price: 499, memType: "DDR5", tier: "high" },
      { id: "64-ddr5", name: "64GB DDR5-6000 Kingston", price: 899, memType: "DDR5", tier: "ultra" },
    ],
  },
  gpu: {
    label: "KARTA GRAFICZNA",
    icon: "◈",
    items: [
      { id: "rtx3060", name: "NVIDIA RTX 3060 12GB", price: 1299, tier: "mid" },
      { id: "rtx4060", name: "NVIDIA RTX 4060 8GB", price: 1499, tier: "mid" },
      { id: "rtx4070", name: "NVIDIA RTX 4070 12GB", price: 2299, tier: "high" },
      { id: "rtx4080", name: "NVIDIA RTX 4080 16GB", price: 4199, tier: "ultra" },
      { id: "rx7600", name: "AMD Radeon RX 7600 8GB", price: 999, tier: "mid" },
      { id: "rx7800xt", name: "AMD Radeon RX 7800 XT", price: 1799, tier: "high" },
    ],
  },
  storage: {
    label: "DYSK SSD",
    icon: "▣",
    items: [
      { id: "ssd-500", name: "Samsung 870 EVO 500GB", price: 199, tier: "entry" },
      { id: "nvme-1tb", name: "Samsung 980 Pro 1TB NVMe", price: 349, tier: "mid" },
      { id: "nvme-2tb", name: "WD Black SN850X 2TB NVMe", price: 599, tier: "high" },
      { id: "nvme-4tb", name: "Seagate FireCuda 4TB NVMe", price: 1099, tier: "ultra" },
    ],
  },
  psu: {
    label: "ZASILACZ",
    icon: "⚡",
    items: [
      { id: "psu-550", name: "be quiet! Pure Power 550W 80+ Gold", price: 299, wattage: 550, tier: "mid" },
      { id: "psu-650", name: "Corsair RM650x 650W 80+ Gold", price: 399, wattage: 650, tier: "mid" },
      { id: "psu-750", name: "Seasonic Focus GX-750 80+ Gold", price: 499, wattage: 750, tier: "high" },
      { id: "psu-850", name: "EVGA SuperNOVA 850W 80+ Platinum", price: 649, wattage: 850, tier: "ultra" },
    ],
  },
  cooling: {
    label: "CHŁODZENIE",
    icon: "❄",
    items: [
      { id: "air-120", name: "be quiet! Pure Rock 2 (120mm)", price: 149, type: "air", tier: "entry" },
      { id: "air-nh-d15", name: "Noctua NH-D15 (Dual Tower)", price: 449, type: "air", tier: "high" },
      { id: "aio-240", name: "Corsair iCUE H100i AIO 240mm", price: 499, type: "aio", tier: "high" },
      { id: "aio-360", name: "NZXT Kraken Z73 AIO 360mm", price: 799, type: "aio", tier: "ultra" },
    ],
  },
};

const SHOPS = {
  xkom: { name: "x-kom", color: "#ff6b35", url: "https://www.x-kom.pl/szukaj?phrase=" },
  morele: { name: "Morele", color: "#00b4d8", url: "https://www.morele.net/wyszukiwarka/?q=" },
  euro: { name: "Euro RTV AGD", color: "#ffd60a", url: "https://www.euro.com.pl/search.bhtml?keyword=" },
};

const TIER_COLORS = {
  entry: "#64748b",
  mid: "#22c55e",
  high: "#3b82f6",
  ultra: "#f59e0b",
};

const TIER_LABELS = {
  entry: "BASIC",
  mid: "MID",
  high: "HIGH",
  ultra: "ULTRA",
};

function checkCompatibility(selected) {
  const issues = [];
  const { cpu, motherboard, ram } = selected;

  if (cpu && motherboard) {
    const cpuItem = Object.values(COMPONENTS.cpu.items).find(i => i.id === cpu);
    const mbItem = Object.values(COMPONENTS.motherboard.items).find(i => i.id === motherboard);
    if (cpuItem && mbItem && cpuItem.socket !== mbItem.socket) {
      issues.push({ type: "error", msg: `Socket niezgodny: ${cpuItem.name} (${cpuItem.socket}) ≠ ${mbItem.name} (${mbItem.socket})` });
    }
  }

  if (motherboard && ram) {
    const mbItem = Object.values(COMPONENTS.motherboard.items).find(i => i.id === motherboard);
    const ramItem = Object.values(COMPONENTS.ram.items).find(i => i.id === ram);
    if (mbItem && ramItem && mbItem.memType !== ramItem.memType) {
      issues.push({ type: "error", msg: `Pamięć niezgodna: Płyta wymaga ${mbItem.memType}, wybrano ${ramItem.memType}` });
    }
  }

  return issues;
}

function getSelectedItem(type, id) {
  return COMPONENTS[type]?.items.find(i => i.id === id);
}

export default function App() {
  const [selected, setSelected] = useState({});
  const [activeSlot, setActiveSlot] = useState("cpu");
  const [orderModal, setOrderModal] = useState(false);
  const [orderForm, setOrderForm] = useState({ name: "", email: "", phone: "", notes: "" });
  const [orderSent, setOrderSent] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  const totalPrice = Object.entries(selected).reduce((sum, [type, id]) => {
    const item = getSelectedItem(type, id);
    return sum + (item?.price || 0);
  }, 0);

  const compatibility = checkCompatibility(selected);
  const hasErrors = compatibility.some(c => c.type === "error");
  const completedCount = Object.keys(selected).length;
  const totalSlots = Object.keys(COMPONENTS).length;

  const handleSelect = (type, id) => {
    setSelected(prev => ({ ...prev, [type]: id }));
    setAnimKey(k => k + 1);
    const keys = Object.keys(COMPONENTS);
    const next = keys[keys.indexOf(type) + 1];
    if (next) setActiveSlot(next);
  };

  const handleSubmitOrder = () => {
    setOrderSent(true);
    setTimeout(() => { setOrderModal(false); setOrderSent(false); }, 3000);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      color: "#e2e8f0",
      fontFamily: "'Courier New', 'Lucida Console', monospace",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Grid background */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(255,107,53,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,107,53,0.03) 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
        pointerEvents: "none",
      }} />

      {/* Corner accents */}
      <div style={{ position: "fixed", top: 0, left: 0, width: 120, height: 120, zIndex: 1, pointerEvents: "none" }}>
        <svg width="120" height="120" viewBox="0 0 120 120">
          <path d="M0,60 L0,0 L60,0" fill="none" stroke="#ff6b35" strokeWidth="1.5" opacity="0.4" />
          <path d="M0,40 L0,0 L40,0" fill="none" stroke="#ff6b35" strokeWidth="0.5" opacity="0.3" />
        </svg>
      </div>
      <div style={{ position: "fixed", top: 0, right: 0, width: 120, height: 120, zIndex: 1, pointerEvents: "none" }}>
        <svg width="120" height="120" viewBox="0 0 120 120">
          <path d="M120,60 L120,0 L60,0" fill="none" stroke="#ff6b35" strokeWidth="1.5" opacity="0.4" />
        </svg>
      </div>

      <div style={{ position: "relative", zIndex: 2, maxWidth: 1100, margin: "0 auto", padding: "24px 16px" }}>

        {/* Header */}
        <div style={{ marginBottom: 32, borderBottom: "1px solid rgba(255,107,53,0.2)", paddingBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div>
              <div style={{ fontSize: 11, letterSpacing: 6, color: "#ff6b35", marginBottom: 4, opacity: 0.7 }}>
                SYSTEM / KONFIGURATOR
              </div>
              <h1 style={{
                fontSize: "clamp(24px, 5vw, 42px)",
                fontWeight: 900,
                margin: 0,
                letterSpacing: -1,
                lineHeight: 1,
                fontFamily: "'Georgia', serif",
              }}>
                ZBUDUJ<br />
                <span style={{ color: "#ff6b35" }}>SWÓJ PC</span>
              </h1>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 11, color: "#64748b", letterSpacing: 3, marginBottom: 4 }}>POSTĘP</div>
              <div style={{ fontSize: 28, fontWeight: 900, color: completedCount === totalSlots ? "#22c55e" : "#e2e8f0" }}>
                {completedCount}<span style={{ color: "#334155", fontSize: 18 }}>/{totalSlots}</span>
              </div>
              <div style={{ display: "flex", gap: 3, justifyContent: "flex-end", marginTop: 6 }}>
                {Object.keys(COMPONENTS).map(k => (
                  <div key={k} style={{
                    width: 14, height: 4,
                    background: selected[k] ? "#ff6b35" : "#1e293b",
                    transition: "background 0.3s",
                    borderRadius: 2,
                  }} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 300px", gap: 20, alignItems: "start" }}>

          {/* Left: Slot selector + Component list */}
          <div>
            {/* Slot tabs */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(7, 1fr)",
              gap: 4,
              marginBottom: 16,
            }}>
              {Object.entries(COMPONENTS).map(([key, comp]) => (
                <button
                  key={key}
                  onClick={() => setActiveSlot(key)}
                  style={{
                    background: activeSlot === key ? "#ff6b35" : selected[key] ? "rgba(255,107,53,0.15)" : "#0f172a",
                    border: `1px solid ${activeSlot === key ? "#ff6b35" : selected[key] ? "rgba(255,107,53,0.3)" : "#1e293b"}`,
                    color: activeSlot === key ? "#000" : selected[key] ? "#ff6b35" : "#475569",
                    padding: "8px 4px",
                    cursor: "pointer",
                    fontSize: 9,
                    letterSpacing: 1,
                    fontFamily: "inherit",
                    fontWeight: 700,
                    transition: "all 0.2s",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 3,
                  }}
                >
                  <span style={{ fontSize: 14 }}>{comp.icon}</span>
                  <span style={{ display: "block", lineHeight: 1.1, textAlign: "center" }}>
                    {comp.label.split(" ").map((w, i) => <span key={i} style={{ display: "block" }}>{w}</span>)}
                  </span>
                  {selected[key] && <div style={{ width: 4, height: 4, borderRadius: "50%", background: activeSlot === key ? "#000" : "#ff6b35" }} />}
                </button>
              ))}
            </div>

            {/* Component list */}
            <div style={{
              background: "#0f172a",
              border: "1px solid #1e293b",
              padding: 16,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <div style={{ fontSize: 11, letterSpacing: 4, color: "#ff6b35" }}>
                  {COMPONENTS[activeSlot].icon} {COMPONENTS[activeSlot].label}
                </div>
                {selected[activeSlot] && (
                  <button onClick={() => setSelected(prev => { const n = {...prev}; delete n[activeSlot]; return n; })}
                    style={{ background: "none", border: "1px solid #334155", color: "#64748b", padding: "2px 8px", fontSize: 10, cursor: "pointer", fontFamily: "inherit", letterSpacing: 1 }}>
                    WYCZYŚĆ
                  </button>
                )}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {COMPONENTS[activeSlot].items.map((item) => {
                  const isSelected = selected[activeSlot] === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelect(activeSlot, item.id)}
                      style={{
                        background: isSelected ? "rgba(255,107,53,0.08)" : "transparent",
                        border: `1px solid ${isSelected ? "#ff6b35" : "#1e293b"}`,
                        color: "#e2e8f0",
                        padding: "12px 14px",
                        cursor: "pointer",
                        textAlign: "left",
                        fontFamily: "inherit",
                        transition: "all 0.15s",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 12,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1 }}>
                        <div style={{
                          width: 3,
                          height: 28,
                          background: isSelected ? "#ff6b35" : TIER_COLORS[item.tier] || "#334155",
                          flexShrink: 0,
                        }} />
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>{item.name}</div>
                          <div style={{ fontSize: 10, color: "#475569", letterSpacing: 1 }}>
                            {item.socket && `SOCKET: ${item.socket}`}
                            {item.socket && item.memType && " · "}
                            {item.memType && `MEM: ${item.memType}`}
                            {item.wattage && `${item.wattage}W`}
                            {item.type && item.type.toUpperCase()}
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 3, flexShrink: 0 }}>
                        <div style={{ fontSize: 15, fontWeight: 800, color: isSelected ? "#ff6b35" : "#e2e8f0" }}>
                          {item.price.toLocaleString("pl-PL")} zł
                        </div>
                        <div style={{
                          fontSize: 9,
                          letterSpacing: 2,
                          padding: "2px 5px",
                          background: "transparent",
                          border: `1px solid ${TIER_COLORS[item.tier]}`,
                          color: TIER_COLORS[item.tier],
                        }}>
                          {TIER_LABELS[item.tier]}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Summary */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12, position: "sticky", top: 16 }}>

            {/* Price display */}
            <div style={{
              background: "#0f172a",
              border: "1px solid #1e293b",
              padding: 20,
            }}>
              <div style={{ fontSize: 10, letterSpacing: 4, color: "#64748b", marginBottom: 8 }}>ŁĄCZNA CENA</div>
              <div style={{
                fontSize: 32,
                fontWeight: 900,
                color: totalPrice > 0 ? "#ff6b35" : "#1e293b",
                lineHeight: 1,
                transition: "color 0.3s",
              }}>
                {totalPrice.toLocaleString("pl-PL")}
                <span style={{ fontSize: 16, color: "#475569" }}> zł</span>
              </div>
              {completedCount > 0 && (
                <div style={{ fontSize: 10, color: "#475569", marginTop: 6, letterSpacing: 1 }}>
                  + USŁUGA ZŁOŻENIA: <span style={{ color: "#22c55e" }}>250–400 ZŁ</span>
                </div>
              )}
            </div>

            {/* Selected summary */}
            <div style={{ background: "#0f172a", border: "1px solid #1e293b", padding: 16 }}>
              <div style={{ fontSize: 10, letterSpacing: 4, color: "#64748b", marginBottom: 12 }}>KONFIGURACJA</div>
              {Object.entries(COMPONENTS).map(([key, comp]) => {
                const item = selected[key] ? getSelectedItem(key, selected[key]) : null;
                return (
                  <div key={key} style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "6px 0",
                    borderBottom: "1px solid #0f172a",
                    gap: 8,
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ color: item ? "#ff6b35" : "#1e293b", fontSize: 12 }}>{comp.icon}</span>
                      <span style={{ fontSize: 10, color: item ? "#94a3b8" : "#1e293b", letterSpacing: 1 }}>
                        {comp.label.split(" ")[0]}
                      </span>
                    </div>
                    {item ? (
                      <span style={{ fontSize: 10, color: "#e2e8f0", textAlign: "right", maxWidth: 140, lineHeight: 1.3 }}>
                        {item.name.split(" ").slice(0, 3).join(" ")}
                      </span>
                    ) : (
                      <span style={{ fontSize: 9, color: "#1e293b", letterSpacing: 2 }}>— NIE WYBRANO</span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Compatibility */}
            {compatibility.length > 0 && (
              <div style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.3)", padding: 12 }}>
                <div style={{ fontSize: 10, letterSpacing: 3, color: "#ef4444", marginBottom: 8 }}>⚠ NIEZGODNOŚĆ</div>
                {compatibility.map((c, i) => (
                  <div key={i} style={{ fontSize: 10, color: "#fca5a5", lineHeight: 1.5 }}>{c.msg}</div>
                ))}
              </div>
            )}

            {/* Shop links */}
            {completedCount > 0 && (
              <div style={{ background: "#0f172a", border: "1px solid #1e293b", padding: 14 }}>
                <div style={{ fontSize: 10, letterSpacing: 4, color: "#64748b", marginBottom: 10 }}>KUP CZĘŚCI W</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {Object.entries(SHOPS).map(([key, shop]) => {
                    const firstItem = selected[Object.keys(selected)[0]];
                    const item = getSelectedItem(Object.keys(selected)[0], firstItem);
                    const query = item ? encodeURIComponent(item.name.split(" ").slice(0, 3).join(" ")) : "";
                    return (
                      <a
                        key={key}
                        href={shop.url + query}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "8px 10px",
                          background: "transparent",
                          border: `1px solid ${shop.color}33`,
                          color: shop.color,
                          textDecoration: "none",
                          fontSize: 11,
                          letterSpacing: 2,
                          fontFamily: "inherit",
                          fontWeight: 700,
                          transition: "all 0.2s",
                        }}
                      >
                        {shop.name}
                        <span style={{ opacity: 0.5, fontSize: 10 }}>SZUKAJ →</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Order button */}
            <button
              onClick={() => !hasErrors && completedCount >= 4 && setOrderModal(true)}
              disabled={hasErrors || completedCount < 4}
              style={{
                background: hasErrors || completedCount < 4 ? "#0f172a" : "#ff6b35",
                border: `1px solid ${hasErrors || completedCount < 4 ? "#1e293b" : "#ff6b35"}`,
                color: hasErrors || completedCount < 4 ? "#334155" : "#000",
                padding: "16px",
                fontSize: 12,
                letterSpacing: 4,
                fontFamily: "inherit",
                fontWeight: 900,
                cursor: hasErrors || completedCount < 4 ? "not-allowed" : "pointer",
                transition: "all 0.2s",
                width: "100%",
              }}
            >
              {completedCount < 4 ? `WYBIERZ ${4 - completedCount} WIĘCEJ` : hasErrors ? "POPRAW BŁĘDY" : "ZAMÓW ZŁOŻENIE →"}
            </button>

            {completedCount >= 4 && !hasErrors && (
              <div style={{ fontSize: 9, color: "#475569", textAlign: "center", letterSpacing: 1 }}>
                ZŁOŻENIE + KONFIGURACJA + TESTY = 250–400 ZŁ
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Order Modal */}
      {orderModal && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 100,
          background: "rgba(0,0,0,0.85)",
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: 16,
        }}
          onClick={e => e.target === e.currentTarget && setOrderModal(false)}
        >
          <div style={{
            background: "#0a0a0f",
            border: "1px solid #ff6b35",
            padding: 32,
            maxWidth: 480,
            width: "100%",
            fontFamily: "inherit",
          }}>
            {orderSent ? (
              <div style={{ textAlign: "center", padding: "32px 0" }}>
                <div style={{ fontSize: 40, marginBottom: 16 }}>✓</div>
                <div style={{ fontSize: 14, letterSpacing: 4, color: "#22c55e" }}>ZAMÓWIENIE PRZYJĘTE</div>
                <div style={{ fontSize: 11, color: "#475569", marginTop: 8 }}>Odezwę się w ciągu 24h</div>
              </div>
            ) : (
              <>
                <div style={{ fontSize: 10, letterSpacing: 4, color: "#ff6b35", marginBottom: 4 }}>FORMULARZ</div>
                <div style={{ fontSize: 20, fontWeight: 900, marginBottom: 24, fontFamily: "Georgia, serif" }}>
                  ZAMÓW ZŁOŻENIE PC
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {[
                    { key: "name", label: "IMIĘ I NAZWISKO", type: "text" },
                    { key: "email", label: "E-MAIL", type: "email" },
                    { key: "phone", label: "TELEFON", type: "tel" },
                  ].map(field => (
                    <div key={field.key}>
                      <div style={{ fontSize: 9, letterSpacing: 3, color: "#475569", marginBottom: 5 }}>{field.label}</div>
                      <input
                        type={field.type}
                        value={orderForm[field.key]}
                        onChange={e => setOrderForm(p => ({ ...p, [field.key]: e.target.value }))}
                        style={{
                          width: "100%",
                          background: "#0f172a",
                          border: "1px solid #1e293b",
                          color: "#e2e8f0",
                          padding: "10px 12px",
                          fontSize: 13,
                          fontFamily: "inherit",
                          outline: "none",
                          boxSizing: "border-box",
                        }}
                      />
                    </div>
                  ))}
                  <div>
                    <div style={{ fontSize: 9, letterSpacing: 3, color: "#475569", marginBottom: 5 }}>UWAGI (OPCJONALNIE)</div>
                    <textarea
                      value={orderForm.notes}
                      onChange={e => setOrderForm(p => ({ ...p, notes: e.target.value }))}
                      rows={3}
                      style={{
                        width: "100%",
                        background: "#0f172a",
                        border: "1px solid #1e293b",
                        color: "#e2e8f0",
                        padding: "10px 12px",
                        fontSize: 13,
                        fontFamily: "inherit",
                        outline: "none",
                        resize: "none",
                        boxSizing: "border-box",
                      }}
                    />
                  </div>
                  <div style={{ background: "#0f172a", border: "1px solid #1e293b", padding: 12, fontSize: 11, color: "#64748b", lineHeight: 1.6 }}>
                    KONFIGURACJA: {completedCount}/{totalSlots} KOMPONENTÓW<br />
                    SZACOWANA CENA CZĘŚCI: <span style={{ color: "#ff6b35" }}>{totalPrice.toLocaleString("pl-PL")} ZŁ</span><br />
                    USŁUGA ZŁOŻENIA: <span style={{ color: "#22c55e" }}>250–400 ZŁ</span>
                  </div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <button onClick={() => setOrderModal(false)} style={{
                      flex: 1, background: "none", border: "1px solid #1e293b", color: "#475569",
                      padding: 14, fontSize: 11, letterSpacing: 3, fontFamily: "inherit", cursor: "pointer",
                    }}>ANULUJ</button>
                    <button
                      onClick={handleSubmitOrder}
                      disabled={!orderForm.name || !orderForm.email}
                      style={{
                        flex: 2, background: !orderForm.name || !orderForm.email ? "#0f172a" : "#ff6b35",
                        border: "none", color: !orderForm.name || !orderForm.email ? "#334155" : "#000",
                        padding: 14, fontSize: 11, letterSpacing: 3, fontFamily: "inherit",
                        fontWeight: 900, cursor: !orderForm.name || !orderForm.email ? "not-allowed" : "pointer",
                      }}
                    >
                      WYŚLIJ ZAMÓWIENIE
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
