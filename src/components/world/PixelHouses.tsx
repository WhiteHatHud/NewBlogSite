import React from "react";

interface HouseArtProps {
  highlighted?: boolean;
}

/**
 * 1st House: Authentic Gen 3 FireRed/LeafGreen Poké Mart (Item Shop)
 * Crisp dark pixel outlines, royal blue tiered roof, glowing MART signboard,
 * white plaster facade with eaves shadow, blue-trimmed glass windows & sliding doors.
 */
export const ItemShopHouseArt: React.FC<HouseArtProps> = ({ highlighted }) => (
  <svg
    viewBox="0 0 128 104"
    shapeRendering="crispEdges"
    className={`w-full h-full pixelated transition-transform duration-150 ${
      highlighted
        ? "scale-[1.03] drop-shadow-[0_0_18px_rgba(56,189,248,0.75)]"
        : "drop-shadow-[0_6px_6px_rgba(0,0,0,0.48)]"
    }`}
  >
    {/* Ground shadow */}
    <rect x="6" y="94" width="116" height="8" fill="rgba(0,0,0,0.32)" />

    {/* Outer crisp dark outline for roof */}
    <rect x="10" y="6" width="108" height="36" fill="#0f172a" />
    {/* Gen 3 Poké Mart Royal Blue Roof Layers */}
    <rect x="14" y="8" width="100" height="6" fill="#60a5fa" />
    <rect x="12" y="14" width="104" height="10" fill="#2563eb" />
    <rect x="12" y="24" width="104" height="10" fill="#1d4ed8" />
    <rect x="12" y="34" width="104" height="6" fill="#1e3a8a" />
    {/* Roof pixel highlight & shingle ribs */}
    <rect x="18" y="10" width="92" height="2" fill="#93c5fd" />
    <rect x="24" y="16" width="2" height="18" fill="#1e40af" />
    <rect x="44" y="16" width="2" height="18" fill="#1e40af" />
    <rect x="82" y="16" width="2" height="18" fill="#1e40af" />
    <rect x="102" y="16" width="2" height="18" fill="#1e40af" />

    {/* Iconic Blue/White MART Emblem Plaque */}
    <rect x="38" y="14" width="52" height="20" fill="#0f172a" />
    <rect x="40" y="16" width="48" height="16" fill="#f8fafc" />
    <rect x="42" y="18" width="44" height="12" fill="#0284c7" />
    <text
      x="64"
      y="27"
      textAnchor="middle"
      fill="#ffffff"
      fontSize="9"
      fontFamily="monospace"
      fontWeight="900"
    >
      MART
    </text>

    {/* Storefront Building Body (with crisp dark border) */}
    <rect x="12" y="42" width="104" height="52" fill="#0f172a" />
    <rect x="14" y="44" width="100" height="48" fill="#f1f5f9" />
    {/* Eaves shadow */}
    <rect x="14" y="44" width="100" height="5" fill="#cbd5e1" />
    {/* Blue decorative trim stripe */}
    <rect x="14" y="49" width="100" height="3" fill="#38bdf8" />
    {/* Stone foundation */}
    <rect x="14" y="84" width="100" height="8" fill="#94a3b8" />
    <rect x="14" y="84" width="100" height="2" fill="#64748b" />

    {/* Left Shop Display Window (with shelves & potions) */}
    <rect x="18" y="55" width="28" height="24" fill="#0f172a" />
    <rect x="20" y="57" width="24" height="20" fill="#bae6fd" />
    <rect x="22" y="59" width="8" height="3" fill="#ffffff" />
    <rect x="20" y="68" width="24" height="2" fill="#0369a1" />
    {/* Mini Pokéball & Potion silhouettes in window */}
    <rect x="23" y="64" width="4" height="4" fill="#ef4444" />
    <rect x="30" y="63" width="4" height="5" fill="#8b5cf6" />
    <rect x="37" y="64" width="4" height="4" fill="#22c55e" />

    {/* Right Shop Display Window */}
    <rect x="82" y="55" width="28" height="24" fill="#0f172a" />
    <rect x="84" y="57" width="24" height="20" fill="#bae6fd" />
    <rect x="86" y="59" width="8" height="3" fill="#ffffff" />
    <rect x="84" y="68" width="24" height="2" fill="#0369a1" />
    <rect x="87" y="64" width="4" height="4" fill="#f59e0b" />
    <rect x="94" y="63" width="4" height="5" fill="#0ea5e9" />
    <rect x="101" y="64" width="4" height="4" fill="#ef4444" />

    {/* Automatic Sliding Glass Entrance */}
    <rect x="50" y="55" width="28" height="39" fill="#0f172a" />
    <rect x="52" y="57" width="11" height="35" fill={highlighted ? "#e0f2fe" : "#38bdf8"} />
    <rect x="65" y="57" width="11" height="35" fill={highlighted ? "#e0f2fe" : "#38bdf8"} />
    <rect x="63" y="57" width="2" height="35" fill="#0f172a" />
    {/* Glass reflections */}
    <rect x="54" y="60" width="3" height="8" fill="#ffffff" />
    <rect x="67" y="60" width="3" height="8" fill="#ffffff" />

    {/* Welcome Doormat */}
    <rect x="48" y="94" width="32" height="6" fill="#0f172a" />
    <rect x="50" y="95" width="28" height="4" fill="#0284c7" />
    <rect x="52" y="96" width="24" height="2" fill="#7dd3fc" />
  </svg>
);

/**
 * 2nd House: Authentic Gen 3 Pallet Town House (Red's Home — Hobbies & Food)
 * Classic crimson pitched shingled roof, brick chimney, cream siding,
 * warm curtained windows, wooden front door & classic Pallet Town mailbox.
 */
export const CozyHomeHouseArt: React.FC<HouseArtProps> = ({ highlighted }) => (
  <svg
    viewBox="0 0 128 104"
    shapeRendering="crispEdges"
    className={`w-full h-full pixelated transition-transform duration-150 ${
      highlighted
        ? "scale-[1.03] drop-shadow-[0_0_18px_rgba(251,191,36,0.75)]"
        : "drop-shadow-[0_6px_6px_rgba(0,0,0,0.48)]"
    }`}
  >
    {/* Ground shadow */}
    <rect x="6" y="94" width="116" height="8" fill="rgba(0,0,0,0.32)" />

    {/* Brick Chimney */}
    <rect x="90" y="2" width="16" height="22" fill="#0f172a" />
    <rect x="92" y="4" width="12" height="18" fill="#9a3412" />
    <rect x="90" y="2" width="16" height="4" fill="#7c2d12" />
    <rect x="94" y="8" width="4" height="2" fill="#c2410c" />
    <rect x="98" y="12" width="4" height="2" fill="#c2410c" />

    {/* Classic Gen 3 Red Pitched Roof with Dark Outline */}
    <rect x="18" y="6" width="92" height="10" fill="#0f172a" />
    <rect x="12" y="14" width="104" height="12" fill="#0f172a" />
    <rect x="6" y="24" width="116" height="18" fill="#0f172a" />

    <rect x="20" y="8" width="88" height="8" fill="#ef4444" />
    <rect x="14" y="16" width="100" height="10" fill="#dc2626" />
    <rect x="8" y="26" width="112" height="10" fill="#b91c1c" />
    <rect x="8" y="36" width="112" height="4" fill="#7f1d1d" />

    {/* Shingle highlight lines */}
    <rect x="22" y="10" width="84" height="2" fill="#fca5a5" />
    <rect x="16" y="18" width="96" height="2" fill="#f87171" />
    <rect x="10" y="28" width="108" height="2" fill="#ef4444" />

    {/* Warm Cream Siding Body */}
    <rect x="14" y="42" width="100" height="52" fill="#0f172a" />
    <rect x="16" y="44" width="96" height="48" fill="#fef3c7" />
    {/* Eaves shadow */}
    <rect x="16" y="44" width="96" height="5" fill="#fde68a" />
    {/* Horizontal siding lines */}
    <rect x="16" y="54" width="96" height="1" fill="#f5deb3" />
    <rect x="16" y="64" width="96" height="1" fill="#f5deb3" />
    <rect x="16" y="74" width="96" height="1" fill="#f5deb3" />
    {/* Corner wood posts */}
    <rect x="16" y="44" width="4" height="48" fill="#92400e" />
    <rect x="108" y="44" width="4" height="48" fill="#92400e" />
    {/* Brick foundation */}
    <rect x="16" y="84" width="96" height="8" fill="#a8a29e" />
    <rect x="16" y="84" width="96" height="2" fill="#78716c" />

    {/* Left Cozy Window + Flowerbox */}
    <rect x="24" y="53" width="22" height="20" fill="#0f172a" />
    <rect x="26" y="55" width="18" height="16" fill="#fef08a" />
    <rect x="26" y="55" width="5" height="16" fill="#fb923c" />
    <rect x="34" y="55" width="2" height="16" fill="#78350f" />
    <rect x="26" y="62" width="18" height="2" fill="#78350f" />
    {/* Flowerbox */}
    <rect x="22" y="73" width="26" height="5" fill="#78350f" />
    <rect x="24" y="70" width="4" height="3" fill="#22c55e" />
    <rect x="25" y="69" width="2" height="2" fill="#f43f5e" />
    <rect x="33" y="70" width="4" height="3" fill="#22c55e" />
    <rect x="34" y="69" width="2" height="2" fill="#facc15" />
    <rect x="42" y="70" width="4" height="3" fill="#22c55e" />
    <rect x="43" y="69" width="2" height="2" fill="#f43f5e" />

    {/* Right Cozy Window + Flowerbox */}
    <rect x="82" y="53" width="22" height="20" fill="#0f172a" />
    <rect x="84" y="55" width="18" height="16" fill="#fef08a" />
    <rect x="97" y="55" width="5" height="16" fill="#fb923c" />
    <rect x="92" y="55" width="2" height="16" fill="#78350f" />
    <rect x="84" y="62" width="18" height="2" fill="#78350f" />
    <rect x="80" y="73" width="26" height="5" fill="#78350f" />
    <rect x="82" y="70" width="4" height="3" fill="#22c55e" />
    <rect x="83" y="69" width="2" height="2" fill="#facc15" />
    <rect x="91" y="70" width="4" height="3" fill="#22c55e" />
    <rect x="92" y="69" width="2" height="2" fill="#f43f5e" />
    <rect x="100" y="70" width="4" height="3" fill="#22c55e" />
    <rect x="101" y="69" width="2" height="2" fill="#38bdf8" />

    {/* Classic Wooden Front Door */}
    <rect x="52" y="54" width="24" height="40" fill="#0f172a" />
    <rect x="54" y="56" width="20" height="36" fill={highlighted ? "#d97706" : "#92400e"} />
    <rect x="57" y="59" width="14" height="11" fill="#78350f" />
    <rect x="57" y="74" width="14" height="12" fill="#78350f" />
    <rect x="69" y="72" width="3" height="3" fill="#facc15" />

    {/* Pallet Town Mailbox beside front door */}
    <rect x="2" y="72" width="10" height="10" fill="#0f172a" />
    <rect x="3" y="73" width="8" height="8" fill="#e2e8f0" />
    <rect x="3" y="73" width="8" height="3" fill="#ef4444" />
    <rect x="6" y="82" width="3" height="12" fill="#78350f" />

    {/* Welcome Doormat */}
    <rect x="50" y="94" width="28" height="6" fill="#0f172a" />
    <rect x="52" y="95" width="24" height="4" fill="#d97706" />
    <rect x="54" y="96" width="20" height="2" fill="#fcd34d" />
  </svg>
);

/**
 * 3rd House: Authentic Gen 3 Professor Oak's Research Lab (Contact Me — Starter Lab)
 * Wide sage/teal-slate stepped research roof, rooftop Pokéball dome & radar antenna,
 * twin large laboratory windows, stone walls & double lab doors.
 */
export const StarterLabHouseArt: React.FC<HouseArtProps> = ({ highlighted }) => (
  <svg
    viewBox="0 0 128 104"
    shapeRendering="crispEdges"
    className={`w-full h-full pixelated transition-transform duration-150 ${
      highlighted
        ? "scale-[1.03] drop-shadow-[0_0_18px_rgba(244,63,94,0.75)]"
        : "drop-shadow-[0_6px_6px_rgba(0,0,0,0.48)]"
    }`}
  >
    {/* Ground shadow */}
    <rect x="6" y="94" width="116" height="8" fill="rgba(0,0,0,0.32)" />

    {/* Rooftop Research Antenna / Wind Vane */}
    <rect x="96" y="0" width="2" height="14" fill="#cbd5e1" />
    <rect x="92" y="3" width="10" height="2" fill="#f43f5e" />
    <rect x="95" y="0" width="4" height="3" fill="#38bdf8" />

    {/* Stepped Research Lab Roof (Classic Oak's Lab Teal/Slate + Crimson Accent) */}
    <rect x="14" y="8" width="100" height="10" fill="#0f172a" />
    <rect x="8" y="16" width="112" height="26" fill="#0f172a" />

    <rect x="16" y="10" width="96" height="8" fill="#14b8a6" />
    <rect x="10" y="18" width="108" height="12" fill="#0f766e" />
    <rect x="10" y="30" width="108" height="10" fill="#115e59" />
    {/* Roof panel highlights */}
    <rect x="20" y="12" width="88" height="2" fill="#5eead4" />
    <rect x="14" y="20" width="100" height="2" fill="#2dd4bf" />

    {/* Giant Centered Pokéball Research Crest */}
    <rect x="50" y="12" width="28" height="28" fill="#0f172a" />
    <rect x="52" y="14" width="24" height="11" fill="#ef4444" />
    <rect x="54" y="16" width="6" height="3" fill="#fca5a5" />
    <rect x="52" y="27" width="24" height="11" fill="#f8fafc" />
    <rect x="52" y="25" width="24" height="2" fill="#0f172a" />
    <rect x="60" y="21" width="8" height="10" fill="#0f172a" />
    <rect x="62" y="23" width="4" height="6" fill="#f8fafc" />

    {/* Lab Facade Body */}
    <rect x="10" y="42" width="108" height="52" fill="#0f172a" />
    <rect x="12" y="44" width="104" height="48" fill="#e2e8f0" />
    {/* Eaves shadow */}
    <rect x="12" y="44" width="104" height="5" fill="#cbd5e1" />
    {/* Stone block foundation */}
    <rect x="12" y="84" width="104" height="8" fill="#64748b" />
    <rect x="12" y="84" width="104" height="2" fill="#475569" />

    {/* Left Wide Lab Window */}
    <rect x="18" y="54" width="28" height="22" fill="#0f172a" />
    <rect x="20" y="56" width="24" height="18" fill="#a7f3d0" />
    <rect x="22" y="58" width="8" height="3" fill="#ecfdf5" />
    <rect x="31" y="56" width="2" height="18" fill="#0f766e" />

    {/* Right Wide Lab Window */}
    <rect x="82" y="54" width="28" height="22" fill="#0f172a" />
    <rect x="84" y="56" width="24" height="18" fill="#a7f3d0" />
    <rect x="86" y="58" width="8" height="3" fill="#ecfdf5" />
    <rect x="95" y="56" width="2" height="18" fill="#0f766e" />

    {/* Double Lab Entrance Doors */}
    <rect x="50" y="54" width="28" height="40" fill="#0f172a" />
    <rect x="52" y="56" width="11" height="36" fill={highlighted ? "#fda4af" : "#e11d48"} />
    <rect x="65" y="56" width="11" height="36" fill={highlighted ? "#fda4af" : "#e11d48"} />
    <rect x="63" y="56" width="2" height="36" fill="#0f172a" />
    {/* Door glass panes */}
    <rect x="54" y="60" width="7" height="12" fill="#ffe4e6" />
    <rect x="67" y="60" width="7" height="12" fill="#ffe4e6" />

    {/* Welcome Doormat */}
    <rect x="48" y="94" width="32" height="6" fill="#0f172a" />
    <rect x="50" y="95" width="28" height="4" fill="#be123c" />
    <rect x="52" y="96" width="24" height="2" fill="#fb7185" />
  </svg>
);
