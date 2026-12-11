import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { ExternalLink, Sparkles, Terminal, Info, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface BentoFoodItem {
  id: string;
  name: string;
  foodType: string;
  foodEmoji: string;
  color: string;
  hoverColor: string;
  geometryType: "box" | "sphere" | "cylinder" | "torus";
  position: [number, number, number];
  size: [number, number, number];
  project: {
    title: string;
    tagline: string;
    description: string;
    tags: string[];
    liveUrl: string;
    badge: string;
    badgeColor: string;
  };
}

export const BENTO_ITEMS: BentoFoodItem[] = [
  {
    id: "item-pyduolearn",
    name: "Python Tamagoyaki (Egg Roll)",
    foodType: "Savory Snack / Duolingo Egg",
    foodEmoji: "🍳",
    color: "#eab308", // Yellow gold
    hoverColor: "#facc15",
    geometryType: "box",
    position: [-2.1, 0.45, 1.1],
    size: [2.0, 0.65, 1.7],
    project: {
      title: "PyDuoLearn",
      tagline: "Gamified Python Learning with Web Sandbox",
      description:
        "Run real-time Python code in a browser sandbox, complete interactive Duolingo-style bite-sized levels, and receive instant AI feedback on syntax errors.",
      tags: ["Python", "Cloud Run", "AI", "EdTech"],
      liveUrl: "https://pyduolearn-1002923438500.asia-southeast1.run.app/",
      badge: "LIVE ON CLOUD RUN",
      badgeColor: "bg-amber-950 text-amber-400 border-amber-500/30",
    },
  },
  {
    id: "item-duedilly",
    name: "Crispy Salmon Nigiri / Compliance Sushi",
    foodType: "Premium Sushi / Due Diligence",
    foodEmoji: "🍣",
    color: "#f97316", // Salmon orange
    hoverColor: "#fb923c",
    geometryType: "cylinder",
    position: [1.7, 0.45, 1.1],
    size: [1.0, 0.7, 1.0],
    project: {
      title: "DueDilly",
      tagline: "AI-Assisted Business Due Diligence & Audit Engine",
      description:
        "Automated financial document parsing, compliance discrepancy analysis, and instant risk stratification dashboards for high-speed corporate verification.",
      tags: ["FinTech", "Cloud Run", "Compliance", "AI"],
      liveUrl: "https://duedilly-uat-gqthvx5oha-as.a.run.app/",
      badge: "UAT LIVE ON CLOUD RUN",
      badgeColor: "bg-emerald-950 text-emerald-400 border-emerald-500/30",
    },
  },
  {
    id: "item-wfhubby",
    name: "Steamed Rice & Furikake / Bento Base",
    foodType: "Staple Base / Core Site",
    foodEmoji: "🍙",
    color: "#06b6d4", // Electric cyan
    hoverColor: "#22d3ee",
    geometryType: "sphere",
    position: [-0.3, 0.5, -1.2],
    size: [1.3, 1.3, 1.3],
    project: {
      title: "wfhubby.com Hub",
      tagline: "Three.js 3D Bento & Multi-Domain Content Engine",
      description:
        "The very site you are viewing right now! Decoupled static-first architecture backed by build-time Google Drive synchronization and 3D Canvas rendering.",
      tags: ["Three.js", "React 18", "Firebase", "GCP"],
      liveUrl: "https://wfhubby.com",
      badge: "ACTIVE ENVIRONMENT",
      badgeColor: "bg-cyan-950 text-cyan-400 border-cyan-500/30",
    },
  },
];

export const ThreeBentoBox: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedItem, setSelectedItem] = useState<BentoFoodItem>(BENTO_ITEMS[0]);
  const [hoveredName, setHoveredName] = useState<string | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene & Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 7.8, 7.5);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 2.2);
    dirLight.position.set(5, 10, 5);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0x10b981, 2.5, 10);
    pointLight.position.set(0, 2, 0);
    scene.add(pointLight);

    // Root Bento Group
    const bentoGroup = new THREE.Group();
    scene.add(bentoGroup);

    // 1. Bento Box Base (Black Lacquer Tray)
    const boxGeo = new THREE.BoxGeometry(6.6, 0.6, 4.8);
    const boxMat = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      roughness: 0.3,
      metalness: 0.6,
    });
    const bentoBase = new THREE.Mesh(boxGeo, boxMat);
    bentoBase.position.y = -0.1;
    bentoBase.receiveShadow = true;
    bentoGroup.add(bentoBase);

    // 2. Bento Dividers (Inner compartments)
    const dividerMat = new THREE.MeshStandardMaterial({
      color: 0xd97706, // Wooden lacquer divider
      roughness: 0.5,
      metalness: 0.2,
    });
    // Vertical divider
    const divV = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.8, 4.6), dividerMat);
    divV.position.set(0.3, 0.3, 0);
    bentoGroup.add(divV);
    // Horizontal divider left
    const divHL = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.8, 0.12), dividerMat);
    divHL.position.set(-1.6, 0.3, 0);
    bentoGroup.add(divHL);

    // 3. Interactive Food Items
    const interactiveMeshes: THREE.Mesh[] = [];

    BENTO_ITEMS.forEach((item) => {
      let geo: THREE.BufferGeometry;
      if (item.geometryType === "box") {
        geo = new THREE.BoxGeometry(item.size[0], item.size[1], item.size[2]);
      } else if (item.geometryType === "cylinder") {
        geo = new THREE.CylinderGeometry(
          item.size[0] / 2,
          item.size[0] / 2,
          item.size[1],
          32
        );
      } else {
        geo = new THREE.SphereGeometry(item.size[0] / 2, 32, 32);
      }

      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(item.color),
        roughness: 0.25,
        metalness: 0.15,
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...item.position);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { bentoItem: item, originalColor: item.color };

      interactiveMeshes.push(mesh);
      bentoGroup.add(mesh);
    });

    // Raycasting for Interactivity
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handlePointerMove = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(interactiveMeshes);

      if (intersects.length > 0) {
        const hit = intersects[0].object as THREE.Mesh;
        const item = hit.userData.bentoItem as BentoFoodItem;
        setHoveredName(`${item.foodEmoji} ${item.name} → Click to Inspect App`);
        container.style.cursor = "pointer";
      } else {
        setHoveredName(null);
        container.style.cursor = "default";
      }
    };

    const handlePointerClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(interactiveMeshes);

      if (intersects.length > 0) {
        const hit = intersects[0].object as THREE.Mesh;
        const item = hit.userData.bentoItem as BentoFoodItem;
        setSelectedItem(item);
      }
    };

    renderer.domElement.addEventListener("mousemove", handlePointerMove);
    renderer.domElement.addEventListener("click", handlePointerClick);

    // Animation Loop (Slow orbital wobble)
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Gentle floating animation
      bentoGroup.rotation.y = Math.sin(elapsed * 0.4) * 0.15;
      bentoGroup.rotation.x = 0.08 + Math.cos(elapsed * 0.3) * 0.04;

      // Pulse selected mesh gently
      interactiveMeshes.forEach((mesh) => {
        const item = mesh.userData.bentoItem as BentoFoodItem;
        if (item.id === selectedItem?.id) {
          mesh.scale.setScalar(1.08 + Math.sin(elapsed * 4) * 0.04);
        } else {
          mesh.scale.setScalar(1.0);
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      renderer.domElement.removeEventListener("mousemove", handlePointerMove);
      renderer.domElement.removeEventListener("click", handlePointerClick);
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [selectedItem?.id]);

  return (
    <div className="space-y-6">
      {/* 3D Bento Viewport & Selected Project Detail Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-zinc-800/80 bg-zinc-950/70 p-6 sm:p-8 backdrop-blur-xl relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 right-1/4 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

        {/* 3D Canvas Container */}
        <div className="lg:col-span-7 flex flex-col items-center relative">
          <div className="w-full flex items-center justify-between mb-3 px-2">
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
              <Sparkles className="h-4 w-4" />
              <span>3D INTERACTIVE BENTO BOX // CLICK ANY FOOD PORTION</span>
            </div>
            <span className="text-[10px] font-mono text-zinc-500 flex items-center gap-1">
              <RefreshCw className="h-3 w-3 animate-spin text-zinc-400" />
              Live Three.js
            </span>
          </div>

          <div
            ref={mountRef}
            className="w-full h-[360px] sm:h-[420px] rounded-2xl border border-zinc-800/60 bg-gradient-to-b from-zinc-900/50 to-zinc-950/90 shadow-inner relative"
          >
            {/* Hover Tooltip Overlay */}
            {hoveredName && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-emerald-500/40 bg-zinc-900/90 px-4 py-1.5 font-mono text-xs text-emerald-300 shadow-xl backdrop-blur-md pointer-events-none z-20">
                {hoveredName}
              </div>
            )}
          </div>

          {/* Quick Item Selector Buttons below 3D */}
          <div className="flex flex-wrap gap-2 mt-4 justify-center">
            {BENTO_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className={`flex items-center gap-2 rounded-xl px-3 py-1.5 font-mono text-xs transition-all ${
                  selectedItem.id === item.id
                    ? "bg-zinc-800 text-white border border-emerald-500/60 shadow-md"
                    : "bg-zinc-900/60 text-zinc-400 border border-zinc-800/80 hover:text-white"
                }`}
              >
                <span>{item.foodEmoji}</span>
                <span>{item.project.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Right Details Panel for Selected Food / Website */}
        <div className="lg:col-span-5 space-y-5">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[10px] font-mono font-semibold ${selectedItem.project.badgeColor}`}
              >
                {selectedItem.project.badge}
              </span>
              <span className="text-xs font-mono text-zinc-400">
                {selectedItem.foodType}
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-3xl">{selectedItem.foodEmoji}</span>
                <h3 className="text-2xl sm:text-3xl font-mono font-bold text-white tracking-tight">
                  {selectedItem.project.title}
                </h3>
              </div>
              <p className="font-mono text-xs text-emerald-400">
                {selectedItem.name}
              </p>
            </div>

            <p className="text-sm text-zinc-300 font-sans leading-relaxed">
              {selectedItem.project.description}
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {selectedItem.project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[10px] text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Live Launcher Action Button */}
          <div className="pt-3 border-t border-zinc-800/80 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Button
              asChild
              className="bg-emerald-500 text-zinc-950 hover:bg-emerald-400 font-mono text-xs font-bold h-11 px-6 rounded-xl shadow-lg shadow-emerald-500/20 flex-1"
            >
              <a
                href={selectedItem.project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2"
              >
                <span>Test Live App</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>

            <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 px-3 py-2 text-center sm:text-left">
              <span className="text-[10px] font-mono text-zinc-500 block">
                Deployed Destination
              </span>
              <span className="text-xs font-mono text-zinc-300 line-clamp-1">
                {selectedItem.project.liveUrl.replace("https://", "")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
