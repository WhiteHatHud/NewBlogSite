import React from "react";
import { getTrainerSprite } from "@/lib/pokeapi";

export type Direction = "down" | "up" | "left" | "right";

interface PixelTrainerProps {
  direction: Direction;
  step: number; // 0 = idle, 1 = left stride, 2 = right stride
  size?: number;
}

/**
 * Playable Ash Trainer using the authentic Gen-5 style Pokémon Showdown sprite
 * (https://play.pokemonshowdown.com/sprites/trainers/ash.png) with directional
 * flip, grounded shadow, and crisp walk-cycle bob/tilt to match PokeAPI Pokémon.
 */
export const PixelTrainer: React.FC<PixelTrainerProps> = ({
  direction,
  step,
  size = 56,
}) => {
  const isFacingLeft = direction === "left";
  const bobY = step === 0 ? 0 : step === 1 ? -3 : -1;
  const tiltDeg = step === 0 ? 0 : step === 1 ? -4 : 4;

  return (
    <div
      className="relative flex items-end justify-center select-none pointer-events-none"
      style={{ width: size, height: size }}
      aria-label="Ash Trainer"
    >
      {/* Grounded pixel shadow */}
      <div
        className="absolute bottom-0.5 rounded-full bg-black/40"
        style={{
          width: size * 0.58,
          height: size * 0.16,
          transform: step === 0 ? "scale(1)" : "scale(0.9)",
        }}
      />

      {/* Ash Trainer Sprite */}
      <img
        src={getTrainerSprite("ash")}
        alt="Ash"
        draggable={false}
        className="w-full h-full object-contain pixelated drop-shadow-[0_3px_2px_rgba(0,0,0,0.45)]"
        style={{
          transform: `translateY(${bobY}px) scaleX(${
            isFacingLeft ? -1 : 1
          }) rotate(${tiltDeg}deg)`,
          transition: "transform 70ms steps(2, end)",
        }}
      />
    </div>
  );
};
