import React, { useEffect, useRef, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  COMPANION_POKEMON,
  getItemSprite,
  getPokemonAnimatedSprite,
  getPokemonStaticSprite,
} from "@/lib/pokeapi";
import { PixelTrainer, Direction } from "./PixelTrainer";
import {
  ItemShopHouseArt,
  CozyHomeHouseArt,
  StarterLabHouseArt,
} from "./PixelHouses";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, CornerDownLeft } from "lucide-react";

const MAP_W = 960;
const MAP_H = 520;
const PLAYER_W = 48;
const PLAYER_H = 48;
const MOVE_SPEED = 210; // logical px per second

interface HouseDef {
  id: "projects" | "hobbies" | "contact";
  label: string;
  subtitle: string;
  route: string;
  x: number;
  y: number;
  w: number;
  h: number;
  doorX: number; // center of doormat
  doorY: number;
  badgeColor: string;
  mascotId: number;
  mascotName: string;
  mascotOffsetX: number;
  mascotOffsetY: number;
  dialogue: string;
}

const HOUSES: HouseDef[] = [
  {
    id: "projects",
    label: "HACKATHON & PROJECTS",
    subtitle: "POKÉ MART • ITEM SHOP",
    route: "/projects",
    x: 72,
    y: 112,
    w: 224,
    h: 178,
    doorX: 184,
    doorY: 292,
    badgeColor: "bg-sky-500 border-sky-200 text-slate-950",
    mascotId: 479, // Rotom
    mascotName: "Rotom",
    mascotOffsetX: -36,
    mascotOffsetY: 120,
    dialogue:
      "POKÉ MART — Hackathon & Projects! Browse AI apps & agents like a classic Item Shop. Press ENTER or click to enter!",
  },
  {
    id: "hobbies",
    label: "HOBBIES & FOOD",
    subtitle: "WFHUBBY HOME",
    route: "/hobbies",
    x: 368,
    y: 112,
    w: 224,
    h: 178,
    doorX: 480,
    doorY: 292,
    badgeColor: "bg-amber-400 border-amber-100 text-slate-950",
    mascotId: 143, // Snorlax
    mascotName: "Snorlax",
    mascotOffsetX: 214,
    mascotOffsetY: 114,
    dialogue:
      "WFHUBBY HOUSE — Hobbies & Food! Step inside for home-cooked recipes, gym logs & Islamic education. Press ENTER or click!",
  },
  {
    id: "contact",
    label: "CONTACT ME",
    subtitle: "STARTER POKÉBALL LAB",
    route: "/contact",
    x: 664,
    y: 112,
    w: 224,
    h: 178,
    doorX: 776,
    doorY: 292,
    badgeColor: "bg-rose-500 border-rose-200 text-white",
    mascotId: 133, // Eevee
    mascotName: "Eevee",
    mascotOffsetX: 214,
    mascotOffsetY: 126,
    dialogue:
      "PROFESSOR'S LAB — Contact Me! Pick one of the 3 Starter Pokéballs to connect on GitHub, LinkedIn, or Email!",
  },
];

// Decorative pine trees around edges
const TREES = [
  { x: 14, y: 24 },
  { x: 14, y: 120 },
  { x: 14, y: 240 },
  { x: 14, y: 360 },
  { x: 14, y: 448 },
  { x: 912, y: 24 },
  { x: 912, y: 120 },
  { x: 912, y: 240 },
  { x: 912, y: 360 },
  { x: 912, y: 448 },
  { x: 120, y: 18 },
  { x: 315, y: 18 },
  { x: 610, y: 18 },
  { x: 820, y: 18 },
];

const FLOWERS = [
  { x: 105, y: 420, color: "#f43f5e" },
  { x: 130, y: 440, color: "#facc15" },
  { x: 280, y: 432, color: "#38bdf8" },
  { x: 315, y: 340, color: "#facc15" },
  { x: 635, y: 342, color: "#f43f5e" },
  { x: 675, y: 435, color: "#facc15" },
  { x: 825, y: 425, color: "#f43f5e" },
  { x: 850, y: 445, color: "#38bdf8" },
];

function rectsOverlap(
  ax: number,
  ay: number,
  aw: number,
  ah: number,
  bx: number,
  by: number,
  bw: number,
  bh: number
) {
  return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
}

const PixelTree: React.FC = () => (
  <svg
    viewBox="0 0 24 32"
    shapeRendering="crispEdges"
    className="w-full h-full pixelated drop-shadow-[0_4px_3px_rgba(0,0,0,0.4)]"
  >
    <rect x="8" y="24" width="8" height="7" fill="#78350f" />
    <rect x="10" y="24" width="2" height="7" fill="#92400e" />
    <rect x="2" y="14" width="20" height="12" fill="#14532d" />
    <rect x="4" y="8" width="16" height="10" fill="#166534" />
    <rect x="6" y="3" width="12" height="8" fill="#15803d" />
    <rect x="8" y="1" width="8" height="4" fill="#22c55e" />
    <rect x="6" y="10" width="4" height="2" fill="#22c55e" />
    <rect x="14" y="16" width="4" height="2" fill="#22c55e" />
  </svg>
);

export const PixelTown: React.FC = () => {
  const navigate = useNavigate();

  const [playerPos, setPlayerPos] = useState({ x: 462, y: 378 });
  const [followerPos, setFollowerPos] = useState({ x: 416, y: 382 });
  const [direction, setDirection] = useState<Direction>("up");
  const [step, setStep] = useState<number>(0);
  const [nearHouse, setNearHouse] = useState<HouseDef | null>(null);
  const [hoveredHouse, setHoveredHouse] = useState<HouseDef | null>(null);
  const [companionIdx, setCompanionIdx] = useState<number>(0);
  const [enteringHouse, setEnteringHouse] = useState<HouseDef | null>(null);

  const keysRef = useRef<Set<string>>(new Set());
  const posRef = useRef({ x: 462, y: 378 });
  const followerRef = useRef({ x: 416, y: 382 });
  const dirRef = useRef<Direction>("up");
  const walkAccumRef = useRef(0);
  const enteringRef = useRef(false);

  const companion = COMPANION_POKEMON[companionIdx];

  const enterHouse = useCallback(
    (house: HouseDef) => {
      if (enteringRef.current) return;
      enteringRef.current = true;
      setEnteringHouse(house);
      setTimeout(() => {
        navigate(house.route);
      }, 280);
    },
    [navigate]
  );

  // Keyboard listeners
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      // Don't hijack typing inside inputs or command menu
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      const key = e.key.toLowerCase();
      if (
        ["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(
          key
        )
      ) {
        e.preventDefault();
        keysRef.current.add(key);
      }

      if (key === "enter" || key === " ") {
        if (nearHouse) {
          e.preventDefault();
          enterHouse(nearHouse);
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key.toLowerCase());
    };

    const onBlur = () => {
      keysRef.current.clear();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
    };
  }, [nearHouse, enterHouse]);

  // 60fps movement & collision loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!enteringRef.current) {
        const keys = keysRef.current;
        let vx = 0;
        let vy = 0;
        if (keys.has("arrowleft") || keys.has("a")) vx -= 1;
        if (keys.has("arrowright") || keys.has("d")) vx += 1;
        if (keys.has("arrowup") || keys.has("w")) vy -= 1;
        if (keys.has("arrowdown") || keys.has("s")) vy += 1;

        if (vx !== 0 || vy !== 0) {
          const len = Math.hypot(vx, vy);
          vx = (vx / len) * MOVE_SPEED * dt;
          vy = (vy / len) * MOVE_SPEED * dt;

          // Determine facing direction
          let nextDir: Direction = dirRef.current;
          if (Math.abs(vx) > Math.abs(vy)) {
            nextDir = vx < 0 ? "left" : "right";
          } else {
            nextDir = vy < 0 ? "up" : "down";
          }
          if (nextDir !== dirRef.current) {
            dirRef.current = nextDir;
            setDirection(nextDir);
          }

          // Check X movement with AABB collision against house bodies
          const cur = posRef.current;
          let nextX = Math.max(54, Math.min(MAP_W - 54 - PLAYER_W, cur.x + vx));
          let nextY = Math.max(76, Math.min(MAP_H - 54 - PLAYER_H, cur.y + vy));

          // Solid colliders for the 3 houses (excluding the doormat area at bottom)
          const colliders = HOUSES.map((h) => ({
            x: h.x + 18,
            y: h.y + 42,
            w: h.w - 36,
            h: h.h - 52,
          }));

          const blockedX = colliders.some((c) =>
            rectsOverlap(nextX, cur.y, PLAYER_W, PLAYER_H, c.x, c.y, c.w, c.h)
          );
          if (blockedX) nextX = cur.x;

          const blockedY = colliders.some((c) =>
            rectsOverlap(nextX, nextY, PLAYER_W, PLAYER_H, c.x, c.y, c.w, c.h)
          );
          if (blockedY) nextY = cur.y;

          posRef.current = { x: nextX, y: nextY };
          setPlayerPos({ x: nextX, y: nextY });

          // Smooth companion Pokémon follow
          const targetFX =
            nextDir === "left"
              ? nextX + 42
              : nextDir === "right"
              ? nextX - 42
              : nextX - 38;
          const targetFY =
            nextDir === "up"
              ? nextY + 34
              : nextDir === "down"
              ? nextY - 26
              : nextY + 4;
          const f = followerRef.current;
          followerRef.current = {
            x: f.x + (targetFX - f.x) * Math.min(1, dt * 6.5),
            y: f.y + (targetFY - f.y) * Math.min(1, dt * 6.5),
          };
          setFollowerPos({ ...followerRef.current });

          // Walk animation step
          walkAccumRef.current += dt;
          if (walkAccumRef.current > 0.14) {
            walkAccumRef.current = 0;
            setStep((prev) => (prev === 1 ? 2 : 1));
          }

          // Check proximity to doors
          const px = nextX + PLAYER_W / 2;
          const py = nextY + PLAYER_H / 2;
          const closest =
            HOUSES.find((h) => Math.hypot(px - h.doorX, py - h.doorY) < 56) || null;
          setNearHouse(closest);

          // Auto-enter if trainer walks right into the open doorway while pressing up
          if (
            closest &&
            vy < 0 &&
            Math.abs(px - closest.doorX) < 26 &&
            py < closest.doorY + 6
          ) {
            enterHouse(closest);
          }
        } else {
          if (walkAccumRef.current !== 0) {
            walkAccumRef.current = 0;
            setStep(0);
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [enterHouse]);

  // Helpers for on-screen D-pad buttons
  const holdKey = (key: string) => () => keysRef.current.add(key);
  const releaseKey = (key: string) => () => keysRef.current.delete(key);

  const activeHouse = hoveredHouse || nearHouse;
  const dialogueText = enteringHouse
    ? `Entering ${enteringHouse.label}...`
    : activeHouse
    ? activeHouse.dialogue
    : "Welcome to WFHUBBY TOWN! Use Arrow Keys / WASD to walk your trainer, or click any of the 3 houses to step inside!";

  return (
    <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-4 select-none">
      {/* Top Retro HUD Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-zinc-700/90 bg-zinc-900/90 px-4 py-2.5 shadow-xl">
        <div className="flex items-center gap-3">
          <img
            src={getItemSprite("town-map")}
            alt="Town Map"
            className="h-7 w-7 pixelated"
          />
          <div>
            <h1 className="font-pixel text-xs sm:text-sm text-emerald-400 tracking-wide">
              WFHUBBY TOWN
            </h1>
            <p className="font-mono text-[11px] text-zinc-400">
              Hudzaifah Bin M. Taufiq • AI Engineer & Builder
            </p>
          </div>
        </div>

        {/* Companion Switcher */}
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline font-mono text-[11px] text-zinc-400">
            Partner:
          </span>
          <div className="flex items-center gap-1 rounded-xl border border-zinc-700 bg-zinc-950/80 p-1">
            {COMPANION_POKEMON.map((poke, idx) => (
              <button
                key={poke.id}
                onClick={() => setCompanionIdx(idx)}
                title={`Walk with ${poke.name}`}
                className={`flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-mono transition-all ${
                  idx === companionIdx
                    ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/60"
                    : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
                }`}
              >
                <img
                  src={getPokemonStaticSprite(poke.id)}
                  alt={poke.name}
                  className="h-6 w-6 pixelated object-contain"
                />
                <span className="hidden md:inline">{poke.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Playable Pixel World Viewport */}
      <div className="relative w-full aspect-[960/520] rounded-2xl border-4 border-zinc-700 bg-[#52a648] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.65)]">
        {/* Retro Grass Tile Pattern */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundColor: "#58b04c",
            backgroundImage: `
              radial-gradient(circle at 20% 30%, rgba(134, 239, 172, 0.25) 2px, transparent 2px),
              radial-gradient(circle at 75% 65%, rgba(22, 101, 52, 0.22) 2px, transparent 2px),
              linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px),
              linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px, 64px 64px, 32px 32px, 32px 32px",
          }}
        />

        {/* Cobblestone Paths connecting Plaza to all 3 House Doors */}
        <div
          className="absolute pointer-events-none rounded-sm border-y-2 border-[#b59461]"
          style={{
            left: `${(164 / MAP_W) * 100}%`,
            top: `${(350 / MAP_H) * 100}%`,
            width: `${(632 / MAP_W) * 100}%`,
            height: `${(52 / MAP_H) * 100}%`,
            backgroundColor: "#e6cfa3",
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(161,126,74,0.18) 0 2px, transparent 2px 24px)",
          }}
        />
        {/* Vertical walkways up to each door */}
        {HOUSES.map((h) => (
          <div
            key={`path-${h.id}`}
            className="absolute pointer-events-none border-x-2 border-[#b59461]"
            style={{
              left: `${((h.doorX - 24) / MAP_W) * 100}%`,
              top: `${((h.doorY - 8) / MAP_H) * 100}%`,
              width: `${(48 / MAP_W) * 100}%`,
              height: `${(70 / MAP_H) * 100}%`,
              backgroundColor: "#e6cfa3",
              backgroundImage:
                "repeating-linear-gradient(0deg, rgba(161,126,74,0.18) 0 2px, transparent 2px 18px)",
            }}
          />
        ))}

        {/* Central Town Square Plaza */}
        <div
          className="absolute pointer-events-none rounded-xl border-2 border-[#b59461] flex items-center justify-center"
          style={{
            left: `${(420 / MAP_W) * 100}%`,
            top: `${(340 / MAP_H) * 100}%`,
            width: `${(120 / MAP_W) * 100}%`,
            height: `${(76 / MAP_H) * 100}%`,
            backgroundColor: "#eddcb7",
          }}
        >
          <div className="h-8 w-8 rounded-full border-2 border-[#c7a977] opacity-40" />
        </div>

        {/* Wildflowers */}
        {FLOWERS.map((fl, i) => (
          <div
            key={i}
            className="absolute pointer-events-none animate-pulse"
            style={{
              left: `${(fl.x / MAP_W) * 100}%`,
              top: `${(fl.y / MAP_H) * 100}%`,
              width: `${(12 / MAP_W) * 100}%`,
              height: `${(12 / MAP_H) * 100}%`,
            }}
          >
            <div
              className="w-full h-full rounded-sm shadow-sm"
              style={{ backgroundColor: fl.color }}
            />
          </div>
        ))}

        {/* Perimeter Pine Trees */}
        {TREES.map((t, i) => (
          <div
            key={`tree-${i}`}
            className="absolute pointer-events-none"
            style={{
              left: `${(t.x / MAP_W) * 100}%`,
              top: `${(t.y / MAP_H) * 100}%`,
              width: `${(36 / MAP_W) * 100}%`,
              height: `${(48 / MAP_H) * 100}%`,
            }}
          >
            <PixelTree />
          </div>
        ))}

        {/* The 3 Interactive Houses with Bold Top Roof Labels */}
        {HOUSES.map((house) => {
          const isHighlighted =
            nearHouse?.id === house.id || hoveredHouse?.id === house.id;
          return (
            <div
              key={house.id}
              onClick={() => enterHouse(house)}
              onMouseEnter={() => setHoveredHouse(house)}
              onMouseLeave={() => setHoveredHouse(null)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") enterHouse(house);
              }}
              aria-label={`Enter ${house.label}`}
              className="absolute cursor-pointer group focus:outline-none"
              style={{
                left: `${(house.x / MAP_W) * 100}%`,
                top: `${(house.y / MAP_H) * 100}%`,
                width: `${(house.w / MAP_W) * 100}%`,
                height: `${(house.h / MAP_H) * 100}%`,
                zIndex: 10,
              }}
            >
              {/* Clearly Labelled Sign Banner right on top of the House */}
              <div className="absolute -top-9 sm:-top-11 left-1/2 -translate-x-1/2 w-max max-w-[130%] z-20 flex flex-col items-center pointer-events-none">
                <div
                  className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg border-2 font-pixel text-[8px] sm:text-[10px] tracking-tight shadow-[0_4px_0_rgba(0,0,0,0.45)] transition-transform ${
                    house.badgeColor
                  } ${isHighlighted ? "-translate-y-1 scale-105" : ""}`}
                >
                  {house.label}
                </div>
                <span className="mt-0.5 rounded bg-zinc-950/85 px-1.5 py-0.5 font-mono text-[8px] sm:text-[9px] text-zinc-200 tracking-wider">
                  {house.subtitle}
                </span>
              </div>

              {/* House Pixel Art */}
              {house.id === "projects" && (
                <ItemShopHouseArt highlighted={isHighlighted} />
              )}
              {house.id === "hobbies" && (
                <CozyHomeHouseArt highlighted={isHighlighted} />
              )}
              {house.id === "contact" && (
                <StarterLabHouseArt highlighted={isHighlighted} />
              )}

              {/* Door Prompt Pill when trainer stands near */}
              {isHighlighted && (
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 z-30 whitespace-nowrap rounded-full border border-white/80 bg-zinc-950/90 px-2.5 py-0.5 font-pixel text-[8px] text-emerald-300 shadow-lg animate-bounce">
                  ENTER ▶
                </div>
              )}

              {/* PokeAPI Mascot Pokémon hanging out beside each house */}
              <div
                className="absolute pointer-events-none"
                style={{
                  left: `${(house.mascotOffsetX / house.w) * 100}%`,
                  top: `${(house.mascotOffsetY / house.h) * 100}%`,
                  width: "52px",
                  height: "52px",
                }}
                title={house.mascotName}
              >
                <img
                  src={getPokemonAnimatedSprite(house.mascotId)}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      getPokemonStaticSprite(house.mascotId);
                  }}
                  alt={house.mascotName}
                  className="w-full h-full object-contain pixelated drop-shadow-[0_3px_2px_rgba(0,0,0,0.45)]"
                />
              </div>
            </div>
          );
        })}

        {/* Follower Partner Pokémon (from PokeAPI) */}
        <div
          className="absolute pointer-events-none transition-transform"
          style={{
            left: `${(followerPos.x / MAP_W) * 100}%`,
            top: `${(followerPos.y / MAP_H) * 100}%`,
            width: `${(44 / MAP_W) * 100}%`,
            height: `${(44 / MAP_H) * 100}%`,
            zIndex: 18,
          }}
        >
          <img
            src={getPokemonAnimatedSprite(companion.id)}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = getPokemonStaticSprite(
                companion.id
              );
            }}
            alt={companion.name}
            className="w-full h-full object-contain pixelated drop-shadow-[0_3px_2px_rgba(0,0,0,0.45)]"
          />
        </div>

        {/* Playable Ash Trainer */}
        <div
          className="absolute pointer-events-none flex items-end justify-center"
          style={{
            left: `${(playerPos.x / MAP_W) * 100}%`,
            top: `${(playerPos.y / MAP_H) * 100}%`,
            width: `${(PLAYER_W / MAP_W) * 100}%`,
            height: `${(PLAYER_H / MAP_H) * 100}%`,
            zIndex: 20,
          }}
        >
          <PixelTrainer direction={direction} step={step} size={56} />
        </div>

        {/* Screen transition flash when entering a house */}
        {enteringHouse && (
          <div className="absolute inset-0 z-50 bg-zinc-950/90 flex flex-col items-center justify-center gap-3 animate-in fade-in duration-200">
            <img
              src={getItemSprite("poke-ball")}
              alt="Loading"
              className="h-10 w-10 pixelated animate-spin"
            />
            <p className="font-pixel text-xs sm:text-sm text-emerald-400">
              ENTERING {enteringHouse.label}...
            </p>
          </div>
        )}
      </div>

      {/* Classic Pokémon Bottom Dialogue Box + Mobile D-Pad */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* RPG Dialogue Box */}
        <div className="lg:col-span-8 rpg-box rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3">
          <div className="flex items-start gap-3">
            <img
              src={getPokemonStaticSprite(companion.id)}
              alt={companion.name}
              className="h-11 w-11 pixelated shrink-0 rounded-xl bg-zinc-900/90 border border-zinc-700 p-1"
            />
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="font-pixel text-[10px] text-emerald-400">
                  {activeHouse ? activeHouse.subtitle : "TOWN GUIDE"}
                </span>
                <span className="text-[10px] font-mono text-zinc-500">
                  • PokeAPI Sprites
                </span>
              </div>
              <p className="font-mono text-xs sm:text-sm text-zinc-100 leading-relaxed">
                {dialogueText}
                <span className="inline-block ml-1.5 text-rose-400 animate-bounce">
                  ▼
                </span>
              </p>
            </div>
          </div>

          {/* Quick-Click House Shortcuts */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-zinc-800">
            <span className="font-mono text-[11px] text-zinc-400 mr-1">
              Quick Jump:
            </span>
            {HOUSES.map((h) => (
              <button
                key={h.id}
                onClick={() => enterHouse(h)}
                className="rounded-lg border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 hover:border-emerald-400/60 px-2.5 py-1 font-mono text-[11px] text-zinc-200 transition-colors"
              >
                {h.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Controller / D-Pad for Touch & Click */}
        <div className="lg:col-span-4 rounded-2xl border-2 border-zinc-700/90 bg-zinc-900/90 p-3.5 flex items-center justify-between gap-4">
          {/* D-Pad */}
          <div className="grid grid-cols-3 gap-1 w-28">
            <div />
            <button
              onMouseDown={holdKey("arrowup")}
              onMouseUp={releaseKey("arrowup")}
              onMouseLeave={releaseKey("arrowup")}
              onTouchStart={holdKey("arrowup")}
              onTouchEnd={releaseKey("arrowup")}
              className="h-9 rounded-lg bg-zinc-800 hover:bg-zinc-700 active:bg-emerald-500 active:text-zinc-950 border border-zinc-600 flex items-center justify-center text-zinc-200"
              aria-label="Move Up"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
            <div />
            <button
              onMouseDown={holdKey("arrowleft")}
              onMouseUp={releaseKey("arrowleft")}
              onMouseLeave={releaseKey("arrowleft")}
              onTouchStart={holdKey("arrowleft")}
              onTouchEnd={releaseKey("arrowleft")}
              className="h-9 rounded-lg bg-zinc-800 hover:bg-zinc-700 active:bg-emerald-500 active:text-zinc-950 border border-zinc-600 flex items-center justify-center text-zinc-200"
              aria-label="Move Left"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div className="h-9 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center">
              <div className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            </div>
            <button
              onMouseDown={holdKey("arrowright")}
              onMouseUp={releaseKey("arrowright")}
              onMouseLeave={releaseKey("arrowright")}
              onTouchStart={holdKey("arrowright")}
              onTouchEnd={releaseKey("arrowright")}
              className="h-9 rounded-lg bg-zinc-800 hover:bg-zinc-700 active:bg-emerald-500 active:text-zinc-950 border border-zinc-600 flex items-center justify-center text-zinc-200"
              aria-label="Move Right"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <div />
            <button
              onMouseDown={holdKey("arrowdown")}
              onMouseUp={releaseKey("arrowdown")}
              onMouseLeave={releaseKey("arrowdown")}
              onTouchStart={holdKey("arrowdown")}
              onTouchEnd={releaseKey("arrowdown")}
              className="h-9 rounded-lg bg-zinc-800 hover:bg-zinc-700 active:bg-emerald-500 active:text-zinc-950 border border-zinc-600 flex items-center justify-center text-zinc-200"
              aria-label="Move Down"
            >
              <ArrowDown className="h-4 w-4" />
            </button>
            <div />
          </div>

          {/* Controls Legend + A Button */}
          <div className="flex-1 flex flex-col items-end justify-between gap-2">
            <div className="text-right font-mono text-[11px] text-zinc-400 space-y-0.5">
              <p>
                <kbd className="rounded bg-zinc-800 px-1.5 py-0.5 text-zinc-200 border border-zinc-700">
                  ↑↓←→
                </kbd>{" "}
                or{" "}
                <kbd className="rounded bg-zinc-800 px-1.5 py-0.5 text-zinc-200 border border-zinc-700">
                  WASD
                </kbd>
              </p>
              <p className="text-zinc-500">Walk or click a house</p>
            </div>
            <button
              onClick={() => nearHouse && enterHouse(nearHouse)}
              disabled={!nearHouse}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 font-pixel text-[10px] border-2 transition-all ${
                nearHouse
                  ? "bg-emerald-500 border-emerald-200 text-zinc-950 shadow-lg shadow-emerald-500/30 hover:bg-emerald-400 cursor-pointer"
                  : "bg-zinc-800 border-zinc-700 text-zinc-500 cursor-not-allowed"
              }`}
            >
              <CornerDownLeft className="h-3.5 w-3.5" />
              <span>A: ENTER</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
