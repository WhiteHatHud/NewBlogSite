import React from "react";

interface HouseArtProps {
  highlighted?: boolean;
}

/**
 * 1st House: Poké Mart / Item Shop (Blue roof, MART badge, glowing shop windows)
 */
export const ItemShopHouseArt: React.FC<HouseArtProps> = ({ highlighted }) => (
  <svg
    viewBox="0 0 120 96"
    shapeRendering="crispEdges"
    className={`w-full h-full pixelated transition-transform duration-150 ${
      highlighted ? "scale-[1.03] drop-shadow-[0_0_16px_rgba(56,189,248,0.65)]" : "drop-shadow-[0_6px_6px_rgba(0,0,0,0.45)]"
    }`}
  >
    {/* Ground shadow */}
    <rect x="6" y="86" width="108" height="8" fill="rgba(0,0,0,0.28)" />

    {/* Blue Poké Mart Roof */}
    <rect x="8" y="8" width="104" height="30" fill="#1d4ed8" />
    <rect x="12" y="4" width="96" height="8" fill="#2563eb" />
    <rect x="16" y="10" width="88" height="4" fill="#60a5fa" />
    {/* Roof stripes */}
    <rect x="8" y="34" width="104" height="6" fill="#1e3a8a" />
    {/* Awning stripes */}
    <rect x="10" y="38" width="100" height="6" fill="#f8fafc" />
    <rect x="10" y="38" width="12" height="6" fill="#0284c7" />
    <rect x="34" y="38" width="12" height="6" fill="#0284c7" />
    <rect x="58" y="38" width="12" height="6" fill="#0284c7" />
    <rect x="82" y="38" width="12" height="6" fill="#0284c7" />
    <rect x="102" y="38" width="8" height="6" fill="#0284c7" />

    {/* MART Sign Plate on Roof */}
    <rect x="36" y="15" width="48" height="16" fill="#0f172a" />
    <rect x="38" y="17" width="44" height="12" fill="#38bdf8" />
    <text
      x="60"
      y="26"
      textAnchor="middle"
      fill="#0f172a"
      fontSize="9"
      fontFamily="monospace"
      fontWeight="900"
    >
      MART
    </text>

    {/* Store Walls */}
    <rect x="12" y="44" width="96" height="44" fill="#f1f5f9" />
    <rect x="12" y="44" width="96" height="4" fill="#cbd5e1" />
    <rect x="12" y="82" width="96" height="6" fill="#94a3b8" />

    {/* Left Showcase Window */}
    <rect x="18" y="52" width="24" height="20" fill="#1e293b" />
    <rect x="20" y="54" width="20" height="16" fill="#7dd3fc" />
    <rect x="22" y="56" width="6" height="4" fill="#e0f2fe" />
    <rect x="24" y="64" width="12" height="4" fill="#0284c7" />

    {/* Right Showcase Window */}
    <rect x="78" y="52" width="24" height="20" fill="#1e293b" />
    <rect x="80" y="54" width="20" height="16" fill="#7dd3fc" />
    <rect x="82" y="56" width="6" height="4" fill="#e0f2fe" />
    <rect x="84" y="64" width="12" height="4" fill="#0284c7" />

    {/* Automatic Sliding Glass Door */}
    <rect x="48" y="52" width="24" height="36" fill="#0f172a" />
    <rect x="50" y="54" width="9" height="32" fill={highlighted ? "#bae6fd" : "#38bdf8"} />
    <rect x="61" y="54" width="9" height="32" fill={highlighted ? "#bae6fd" : "#38bdf8"} />
    <rect x="59" y="54" width="2" height="32" fill="#0f172a" />
    {/* Welcome Mat */}
    <rect x="46" y="88" width="28" height="5" fill="#0284c7" />
    <rect x="48" y="89" width="24" height="3" fill="#38bdf8" />
  </svg>
);

/**
 * 2nd House: Cozy Normal House (Warm terracotta/red tiled roof, chimney, flower boxes)
 */
export const CozyHomeHouseArt: React.FC<HouseArtProps> = ({ highlighted }) => (
  <svg
    viewBox="0 0 120 96"
    shapeRendering="crispEdges"
    className={`w-full h-full pixelated transition-transform duration-150 ${
      highlighted ? "scale-[1.03] drop-shadow-[0_0_16px_rgba(251,191,36,0.65)]" : "drop-shadow-[0_6px_6px_rgba(0,0,0,0.45)]"
    }`}
  >
    {/* Ground shadow */}
    <rect x="6" y="86" width="108" height="8" fill="rgba(0,0,0,0.28)" />

    {/* Chimney */}
    <rect x="86" y="2" width="14" height="20" fill="#7c2d12" />
    <rect x="84" y="0" width="18" height="4" fill="#9a3412" />
    {/* Cozy smoke puffs */}
    <rect x="90" y="-4" width="5" height="3" fill="rgba(255,255,255,0.65)" />

    {/* Sloped Terracotta Roof */}
    <rect x="18" y="6" width="84" height="8" fill="#ea580c" />
    <rect x="12" y="14" width="96" height="10" fill="#c2410c" />
    <rect x="6" y="24" width="108" height="12" fill="#9a3412" />
    {/* Roof tile highlights */}
    <rect x="22" y="10" width="76" height="3" fill="#fb923c" />
    <rect x="14" y="20" width="92" height="3" fill="#ea580c" />
    <rect x="6" y="34" width="108" height="4" fill="#7c2d12" />

    {/* Cream/Wood House Walls */}
    <rect x="14" y="38" width="92" height="50" fill="#fef3c7" />
    <rect x="14" y="38" width="92" height="4" fill="#fde68a" />
    {/* Timber framing */}
    <rect x="14" y="38" width="4" height="50" fill="#92400e" />
    <rect x="102" y="38" width="4" height="50" fill="#92400e" />
    <rect x="14" y="82" width="92" height="6" fill="#b45309" />

    {/* Left Window + Flower Box */}
    <rect x="22" y="50" width="20" height="18" fill="#78350f" />
    <rect x="24" y="52" width="16" height="14" fill="#fef08a" />
    <rect x="31" y="52" width="2" height="14" fill="#78350f" />
    <rect x="24" y="58" width="16" height="2" fill="#78350f" />
    <rect x="20" y="68" width="24" height="5" fill="#92400e" />
    <rect x="22" y="66" width="4" height="3" fill="#f43f5e" />
    <rect x="29" y="66" width="4" height="3" fill="#facc15" />
    <rect x="36" y="66" width="4" height="3" fill="#22c55e" />

    {/* Right Window + Flower Box */}
    <rect x="78" y="50" width="20" height="18" fill="#78350f" />
    <rect x="80" y="52" width="16" height="14" fill="#fef08a" />
    <rect x="87" y="52" width="2" height="14" fill="#78350f" />
    <rect x="80" y="58" width="16" height="2" fill="#78350f" />
    <rect x="76" y="68" width="24" height="5" fill="#92400e" />
    <rect x="78" y="66" width="4" height="3" fill="#facc15" />
    <rect x="85" y="66" width="4" height="3" fill="#f43f5e" />
    <rect x="92" y="66" width="4" height="3" fill="#22c55e" />

    {/* Wooden Front Door */}
    <rect x="49" y="52" width="22" height="36" fill="#451a03" />
    <rect x="51" y="54" width="18" height="32" fill={highlighted ? "#d97706" : "#92400e"} />
    <rect x="54" y="57" width="12" height="10" fill="#78350f" />
    <rect x="65" y="70" width="3" height="3" fill="#facc15" />
    {/* Welcome Mat */}
    <rect x="47" y="88" width="26" height="5" fill="#d97706" />
    <rect x="49" y="89" width="22" height="3" fill="#fbbf24" />
  </svg>
);

/**
 * 3rd House: Contact Me — Pokéball Starter Lab (Emerald/Red Pokéball Dome Lab)
 */
export const StarterLabHouseArt: React.FC<HouseArtProps> = ({ highlighted }) => (
  <svg
    viewBox="0 0 120 96"
    shapeRendering="crispEdges"
    className={`w-full h-full pixelated transition-transform duration-150 ${
      highlighted ? "scale-[1.03] drop-shadow-[0_0_16px_rgba(244,63,94,0.65)]" : "drop-shadow-[0_6px_6px_rgba(0,0,0,0.45)]"
    }`}
  >
    {/* Ground shadow */}
    <rect x="6" y="86" width="108" height="8" fill="rgba(0,0,0,0.28)" />

    {/* Lab Roof (Crimson Poké Center / Starter Lab style) */}
    <rect x="14" y="6" width="92" height="10" fill="#e11d48" />
    <rect x="8" y="16" width="104" height="22" fill="#be123c" />
    <rect x="16" y="10" width="88" height="4" fill="#fb7185" />
    <rect x="8" y="34" width="104" height="6" fill="#881337" />

    {/* Giant Pokéball Roof Emblem */}
    <rect x="48" y="12" width="24" height="24" fill="#0f172a" />
    <rect x="50" y="14" width="20" height="9" fill="#ef4444" />
    <rect x="50" y="25" width="20" height="9" fill="#f8fafc" />
    <rect x="50" y="23" width="20" height="2" fill="#0f172a" />
    <rect x="57" y="20" width="6" height="8" fill="#0f172a" />
    <rect x="58" y="21" width="4" height="6" fill="#f8fafc" />

    {/* Lab Walls */}
    <rect x="12" y="40" width="96" height="48" fill="#e2e8f0" />
    <rect x="12" y="40" width="96" height="4" fill="#cbd5e1" />
    <rect x="12" y="82" width="96" height="6" fill="#64748b" />

    {/* Left Lab Window */}
    <rect x="18" y="52" width="24" height="18" fill="#1e293b" />
    <rect x="20" y="54" width="20" height="14" fill="#a7f3d0" />
    <rect x="22" y="56" width="6" height="4" fill="#ecfdf5" />

    {/* Right Lab Window */}
    <rect x="78" y="52" width="24" height="18" fill="#1e293b" />
    <rect x="80" y="54" width="20" height="14" fill="#a7f3d0" />
    <rect x="82" y="56" width="6" height="4" fill="#ecfdf5" />

    {/* Lab Entry Door */}
    <rect x="48" y="52" width="24" height="36" fill="#0f172a" />
    <rect x="50" y="54" width="20" height="32" fill={highlighted ? "#fda4af" : "#f43f5e"} />
    <rect x="54" y="58" width="12" height="12" fill="#ffe4e6" />
    {/* Welcome Mat */}
    <rect x="46" y="88" width="28" height="5" fill="#be123c" />
    <rect x="48" y="89" width="24" height="3" fill="#fb7185" />
  </svg>
);
