import React from "react";

export type Direction = "down" | "up" | "left" | "right";

interface PixelTrainerProps {
  direction: Direction;
  step: number; // 0 = idle, 1 = left foot, 2 = right foot
  size?: number;
}

/**
 * Hand-crafted 16x16 retro pixel-art trainer sprite (red cap, dark hair,
 * blue/emerald adventure jacket, backpack, sneakers) with 4-way walk cycle.
 */
export const PixelTrainer: React.FC<PixelTrainerProps> = ({
  direction,
  step,
  size = 44,
}) => {
  const bobY = step === 0 ? 0 : -1;
  const leftLegY = step === 1 ? 12 : 13;
  const rightLegY = step === 2 ? 12 : 13;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className="pixelated drop-shadow-[0_3px_2px_rgba(0,0,0,0.55)]"
      aria-label="Pixel Trainer"
    >
      {/* Ground shadow */}
      <ellipse cx="8" cy="15.2" rx="4.5" ry="1.1" fill="rgba(0,0,0,0.35)" />

      <g transform={`translate(0, ${bobY})`}>
        {direction === "down" && (
          <>
            {/* Red Cap */}
            <rect x="4" y="1" width="8" height="3" fill="#dc2626" />
            <rect x="5" y="1" width="6" height="1" fill="#ef4444" />
            <rect x="6" y="2" width="4" height="1" fill="#f8fafc" />
            <rect x="3" y="3" width="10" height="1" fill="#991b1b" />
            {/* Hair */}
            <rect x="3" y="4" width="2" height="2" fill="#18181b" />
            <rect x="11" y="4" width="2" height="2" fill="#18181b" />
            {/* Face */}
            <rect x="5" y="4" width="6" height="4" fill="#fed7aa" />
            <rect x="6" y="5" width="1" height="2" fill="#18181b" />
            <rect x="9" y="5" width="1" height="2" fill="#18181b" />
            {/* Jacket / Shirt */}
            <rect x="4" y="8" width="8" height="4" fill="#2563eb" />
            <rect x="7" y="8" width="2" height="4" fill="#f8fafc" />
            {/* Arms */}
            <rect x="3" y={step === 1 ? 8 : 9} width="1" height="3" fill="#1d4ed8" />
            <rect x="12" y={step === 2 ? 8 : 9} width="1" height="3" fill="#1d4ed8" />
            <rect x="3" y={step === 1 ? 11 : 12} width="1" height="1" fill="#fed7aa" />
            <rect x="12" y={step === 2 ? 11 : 12} width="1" height="1" fill="#fed7aa" />
            {/* Pants & Shoes */}
            <rect x="5" y="12" width="2" height="2" fill="#1e293b" />
            <rect x="9" y="12" width="2" height="2" fill="#1e293b" />
            <rect x="5" y={leftLegY} width="2" height="2" fill="#dc2626" />
            <rect x="9" y={rightLegY} width="2" height="2" fill="#dc2626" />
          </>
        )}

        {direction === "up" && (
          <>
            {/* Red Cap Back */}
            <rect x="4" y="1" width="8" height="3" fill="#dc2626" />
            <rect x="5" y="1" width="6" height="1" fill="#ef4444" />
            <rect x="3" y="3" width="10" height="1" fill="#991b1b" />
            {/* Hair Back */}
            <rect x="4" y="4" width="8" height="4" fill="#18181b" />
            {/* Backpack */}
            <rect x="4" y="8" width="8" height="4" fill="#2563eb" />
            <rect x="5" y="8" width="6" height="4" fill="#eab308" />
            <rect x="6" y="9" width="4" height="2" fill="#ca8a04" />
            {/* Arms */}
            <rect x="3" y={step === 1 ? 8 : 9} width="1" height="3" fill="#1d4ed8" />
            <rect x="12" y={step === 2 ? 8 : 9} width="1" height="3" fill="#1d4ed8" />
            {/* Pants & Shoes */}
            <rect x="5" y="12" width="2" height="2" fill="#1e293b" />
            <rect x="9" y="12" width="2" height="2" fill="#1e293b" />
            <rect x="5" y={leftLegY} width="2" height="2" fill="#dc2626" />
            <rect x="9" y={rightLegY} width="2" height="2" fill="#dc2626" />
          </>
        )}

        {direction === "left" && (
          <>
            {/* Cap facing left */}
            <rect x="4" y="1" width="8" height="3" fill="#dc2626" />
            <rect x="2" y="3" width="6" height="1" fill="#991b1b" />
            <rect x="4" y="2" width="2" height="1" fill="#f8fafc" />
            {/* Face + Hair */}
            <rect x="4" y="4" width="5" height="4" fill="#fed7aa" />
            <rect x="9" y="4" width="3" height="4" fill="#18181b" />
            <rect x="5" y="5" width="1" height="2" fill="#18181b" />
            {/* Jacket & Backpack */}
            <rect x="5" y="8" width="5" height="4" fill="#2563eb" />
            <rect x="10" y="8" width="2" height="4" fill="#eab308" />
            {/* Swinging arm */}
            <rect x={step === 1 ? 6 : 7} y="9" width="2" height="3" fill="#1d4ed8" />
            {/* Legs */}
            <rect x={step === 1 ? 5 : 6} y="12" width="2" height="2" fill="#1e293b" />
            <rect x={step === 2 ? 8 : 7} y="12" width="2" height="2" fill="#1e293b" />
            <rect x={step === 1 ? 4 : 6} y="13" width="3" height="2" fill="#dc2626" />
            <rect x={step === 2 ? 8 : 7} y="13" width="3" height="2" fill="#dc2626" />
          </>
        )}

        {direction === "right" && (
          <>
            {/* Cap facing right */}
            <rect x="4" y="1" width="8" height="3" fill="#dc2626" />
            <rect x="8" y="3" width="6" height="1" fill="#991b1b" />
            <rect x="10" y="2" width="2" height="1" fill="#f8fafc" />
            {/* Face + Hair */}
            <rect x="7" y="4" width="5" height="4" fill="#fed7aa" />
            <rect x="4" y="4" width="3" height="4" fill="#18181b" />
            <rect x="10" y="5" width="1" height="2" fill="#18181b" />
            {/* Jacket & Backpack */}
            <rect x="6" y="8" width="5" height="4" fill="#2563eb" />
            <rect x="4" y="8" width="2" height="4" fill="#eab308" />
            {/* Swinging arm */}
            <rect x={step === 1 ? 8 : 7} y="9" width="2" height="3" fill="#1d4ed8" />
            {/* Legs */}
            <rect x={step === 1 ? 9 : 8} y="12" width="2" height="2" fill="#1e293b" />
            <rect x={step === 2 ? 6 : 7} y="12" width="2" height="2" fill="#1e293b" />
            <rect x={step === 1 ? 9 : 7} y="13" width="3" height="2" fill="#dc2626" />
            <rect x={step === 2 ? 5 : 6} y="13" width="3" height="2" fill="#dc2626" />
          </>
        )}
      </g>
    </svg>
  );
};
