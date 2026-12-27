"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Stars, Sparkles } from "@react-three/drei";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Heart,
  LayoutGrid,
  Move3d,
  Orbit,
  X,
} from "lucide-react";
import { img } from "@/lib/images";
import { FAVORITES_STORAGE_KEY } from "@/lib/config";
import type { GalleryCardItem } from "@/lib/portfolio-data";
import { SmartImage } from "./smart-image";
import { cn } from "@/lib/utils";

interface StellarCardGalleryProps {
  items?: GalleryCardItem[];
  title?: string;
  subtitle?: string;
}

const DEFAULT_CARDS: GalleryCardItem[] = [
  { id: "g-1", title: "Dark Crown", category: "Portrait", image: img("/images/gallery/gallery-1.jpg") },
  { id: "g-2", title: "Red Rose", category: "Mood", image: img("/images/gallery/gallery-2.jpg") },
  { id: "g-3", title: "Lightning", category: "Energy", image: img("/images/gallery/gallery-3.jpg") },
  { id: "g-4", title: "Black Hole", category: "Cosmos", image: img("/images/gallery/gallery-4.jpg") },
];

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function useGalleryCardTexture(src: string, title: string): THREE.CanvasTexture {
  const texture = useMemo(() => {
    const w = 512;
    const h = 640;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");

    if (ctx) {
      drawRoundedRect(ctx, 0, 0, w, h, 36);
      ctx.fillStyle = "#0e0e14";
      ctx.fill();

      const glow = ctx.createRadialGradient(w / 2, h * 0.4, 20, w / 2, h * 0.4, 280);
      glow.addColorStop(0, "rgba(229,9,20,0.28)");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = "rgba(255,255,255,0.82)";
      ctx.font = "600 28px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(title, w / 2, h / 2);

      drawRoundedRect(ctx, 3, 3, w - 6, h - 6, 34);
      ctx.strokeStyle = "rgba(255,255,255,0.16)";
      ctx.lineWidth = 4;
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    return tex;
  }, [title]);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (!active) return;
      const canvas = texture.image as HTMLCanvasElement;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      ctx.save();
      drawRoundedRect(ctx, 0, 0, w, h, 36);
      ctx.clip();

      const imgRatio = img.width / img.height;
      const boxRatio = w / h;
      let drawW = w;
      let drawH = h;
      let ox = 0;
      let oy = 0;

      if (imgRatio > boxRatio) {
        drawW = h * imgRatio;
        ox = (w - drawW) / 2;
      } else {
        drawH = w / imgRatio;
        oy = (h - drawH) * 0.22;
      }

      ctx.drawImage(img, ox, oy, drawW, drawH);

      // Subtle bottom dark fade for title legibility
      const fade = ctx.createLinearGradient(0, h * 0.62, 0, h);
      fade.addColorStop(0, "rgba(5,5,5,0)");
      fade.addColorStop(1, "rgba(5,5,5,0.88)");
      ctx.fillStyle = fade;
      ctx.fillRect(0, h * 0.62, w, h * 0.38);

      // Title painted on card face
      ctx.fillStyle = "rgba(255,255,255,0.94)";
      ctx.font = "600 28px sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
      ctx.fillText(title, 30, h - 34);
      ctx.restore();

      // Subtle glass rim border
      drawRoundedRect(ctx, 3, 3, w - 6, h - 6, 34);
      ctx.strokeStyle = "rgba(255,255,255,0.2)";
      ctx.lineWidth = 4;
      ctx.stroke();

      texture.needsUpdate = true;
    };
    img.src = src;

    return () => {
      active = false;
      texture.dispose();
    };
  }, [src, title, texture]);

  return texture;
}

interface FloatingCardMeshProps {
  item: GalleryCardItem;
  position: [number, number, number];
  phase: number;
  isFav: boolean;
  onHover: (item: GalleryCardItem | null) => void;
  onSelect: (index: number) => void;
  index: number;
}

function FloatingCardMesh({
  item,
  position,
  phase,
  isFav,
  onHover,
  onSelect,
  index,
}: FloatingCardMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const borderMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const [hovered, setHovered] = useState(false);
  const texture = useGalleryCardTexture(item.image, item.title);
  const { camera } = useThree();

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;
    const t = state.clock.elapsedTime;

    // Gentle orbital float in 3D space
    g.position.x = position[0] + Math.sin(t * 0.35 + phase) * 0.14;
    g.position.y = position[1] + Math.cos(t * 0.45 + phase * 1.3) * 0.22;
    g.position.z = position[2] + Math.sin(t * 0.28 + phase * 0.7) * 0.14;

    // Smoothly orient toward viewer
    g.quaternion.slerp(camera.quaternion, Math.min(1, delta * 5));

    const targetScale = hovered ? 1.16 : 1;
    g.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);

    if (borderMatRef.current) {
      borderMatRef.current.opacity = hovered ? 0.92 : isFav ? 0.55 : 0.16;
      borderMatRef.current.color.set(
        hovered ? "#E50914" : isFav ? "#F5C542" : "#ffffff"
      );
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        onHover(item);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        onHover(null);
        document.body.style.cursor = "auto";
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(index);
      }}
    >
      {/* Subtle outer halo frame */}
      <mesh position={[0, 0, -0.04]}>
        <planeGeometry args={[2.16, 2.68]} />
        <meshBasicMaterial
          ref={borderMatRef}
          color="#ffffff"
          transparent
          opacity={0.16}
        />
      </mesh>

      {/* Main textured art card */}
      <mesh>
        <planeGeometry args={[2.04, 2.55]} />
        <meshBasicMaterial map={texture} transparent toneMapped={false} />
      </mesh>
    </group>
  );
}

interface GallerySceneProps {
  items: GalleryCardItem[];
  favorites: string[];
  onHover: (item: GalleryCardItem | null) => void;
  onSelect: (index: number) => void;
}

function GalleryScene({ items, favorites, onHover, onSelect }: GallerySceneProps) {
  const [interacting, setInteracting] = useState(false);

  // Fibonacci sphere / galactic orbital distribution for balanced 360° layout
  const placements = useMemo(() => {
    const count = items.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return items.map((_, i) => {
      const y = count > 1 ? 1 - (i / (count - 1)) * 2 : 0;
      const radiusAtY = Math.sqrt(Math.max(0.08, 1 - y * y));
      const theta = goldenAngle * i;
      const shellRadius = 7.4 + (i % 3) * 1.45;
      return {
        position: [
          Math.cos(theta) * radiusAtY * shellRadius,
          y * 4.4,
          Math.sin(theta) * radiusAtY * shellRadius,
        ] as [number, number, number],
        phase: i * 0.9,
      };
    });
  }, [items]);

  return (
    <>
      <color attach="background" args={["#040406"]} />
      <fog attach="fog" args={["#040406", 15, 36]} />

      <ambientLight intensity={0.7} />
      <pointLight position={[8, 6, 8]} intensity={1.4} color="#E50914" />
      <pointLight position={[-8, -5, -8]} intensity={0.9} color="#7c3aed" />

      <Stars
        radius={48}
        depth={40}
        count={2400}
        factor={3.4}
        saturation={0.25}
        fade
        speed={0.6}
      />

      <Sparkles
        count={90}
        scale={[22, 12, 22]}
        size={2.2}
        speed={0.25}
        opacity={0.45}
        color="#E50914"
      />

      {items.map((item, idx) => (
        <FloatingCardMesh
          key={item.id}
          item={item}
          index={idx}
          position={placements[idx].position}
          phase={placements[idx].phase}
          isFav={favorites.includes(item.id)}
          onHover={onHover}
          onSelect={onSelect}
        />
      ))}

      <OrbitControls
        enablePan={false}
        enableDamping
        dampingFactor={0.055}
        autoRotate={!interacting}
        autoRotateSpeed={0.55}
        minDistance={5.5}
        maxDistance={19}
        onStart={() => setInteracting(true)}
        onEnd={() => setInteracting(false)}
      />
    </>
  );
}

class CanvasErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export default function StellarCardGallerySingle({
  items: incomingItems,
  title = "Dark Gallery",
  subtitle = "Drag to drift through space · Scroll or pinch to zoom · Click any card to inspect",
}: StellarCardGalleryProps) {
  const items = incomingItems && incomingItems.length > 0 ? incomingItems : DEFAULT_CARDS;
  const [hasWebGL] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    try {
      const canvas = document.createElement("canvas");
      return Boolean(
        window.WebGLRenderingContext &&
          (canvas.getContext("webgl2") || canvas.getContext("webgl"))
      );
    } catch {
      return false;
    }
  });
  const [viewMode, setViewMode] = useState<"3d" | "grid">(() =>
    hasWebGL ? "3d" : "grid"
  );
  const [hoveredItem, setHoveredItem] = useState<GalleryCardItem | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [favorites, setFavorites] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage error
    }
    return [];
  });

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  }, []);

  const selectedItem =
    selectedIndex !== null ? items[selectedIndex] ?? null : null;

  const handleModalPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  const handleModalNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % items.length
    );
  }, [items.length]);

  // Keyboard modal controls
  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") handleModalPrev();
      if (e.key === "ArrowRight") handleModalNext();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selectedIndex, handleModalPrev, handleModalNext]);

  const handleDownload = async (item: GalleryCardItem) => {
    try {
      const res = await fetch(item.image);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${item.title.toLowerCase().replace(/\s+/g, "-")}.jpg`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      window.open(item.image, "_blank", "noopener,noreferrer");
    }
  };

  const gridFallback = (
    <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3.5 px-5 py-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 sm:gap-4 sm:px-8">
      {items.map((item, idx) => {
        const isFav = favorites.includes(item.id);
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b10] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#E50914]/50 hover:shadow-[0_18px_40px_rgba(229,9,20,0.2)]"
          >
            <SmartImage
              src={item.image}
              alt={item.title}
              title={item.title}
              imgClassName="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
            {isFav && (
              <span className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/70 text-[#E50914] backdrop-blur-md">
                <Heart className="h-3.5 w-3.5 fill-current" />
              </span>
            )}
            <div className="absolute inset-x-0 bottom-0 p-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                {item.category}
              </p>
              <p className="mt-0.5 truncate font-display text-sm font-semibold text-white">
                {item.title}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="relative w-full">
      {/* Top Overlay Controls Bar */}
      <div className="mx-auto mb-6 flex max-w-7xl flex-wrap items-end justify-between gap-4 px-5 sm:px-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#E50914]">
            Stellar Card Gallery · {items.length} Works
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          <p className="mt-2 max-w-xl text-sm text-white/60 sm:text-base">
            {subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur-xl">
          {hasWebGL && (
            <button
              type="button"
              onClick={() => setViewMode("3d")}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all",
                viewMode === "3d"
                  ? "bg-[#E50914] text-white shadow-[0_0_20px_rgba(229,9,20,0.45)]"
                  : "text-white/60 hover:text-white"
              )}
            >
              <Orbit className="h-3.5 w-3.5" />
              3D Space
            </button>
          )}
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all",
              viewMode === "grid"
                ? "bg-[#E50914] text-white shadow-[0_0_20px_rgba(229,9,20,0.45)]"
                : "text-white/60 hover:text-white"
            )}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Grid View
          </button>
        </div>
      </div>

      {/* Main 3D Canvas or Grid */}
      {viewMode === "3d" && hasWebGL ? (
        <div className="relative h-[74vh] min-h-[520px] max-h-[820px] w-full overflow-hidden border-y border-white/8 bg-[#040406]">
          <CanvasErrorBoundary fallback={gridFallback}>
            <Canvas
              camera={{ position: [0, 0.8, 13.8], fov: 50, near: 0.1, far: 120 }}
              dpr={[1, 2]}
              gl={{ antialias: true, powerPreference: "high-performance" }}
            >
              <GalleryScene
                items={items}
                favorites={favorites}
                onHover={setHoveredItem}
                onSelect={(idx) => setSelectedIndex(idx)}
              />
            </Canvas>
          </CanvasErrorBoundary>

          {/* Subtle top/bottom vignette blending into obsidian page */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#050505] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050505] to-transparent"
          />

          {/* Floating HUD Bottom Pill */}
          <div className="pointer-events-none absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/12 bg-black/75 px-4 py-2 text-xs text-white/75 shadow-[0_12px_32px_rgba(0,0,0,0.7)] backdrop-blur-xl">
            <Move3d className="h-3.5 w-3.5 text-[#E50914]" />
            {hoveredItem ? (
              <span className="font-display font-medium text-white">
                {hoveredItem.title}{" "}
                <span className="ml-1 font-mono text-[10px] uppercase tracking-widest text-white/50">
                  · Click to open
                </span>
              </span>
            ) : (
              <span className="whitespace-nowrap">
                Drag to look around · Zoom in/out · {favorites.length} favourited
              </span>
            )}
          </div>
        </div>
      ) : (
        <div className="border-y border-white/8 bg-[#050507]/80">
          {gridFallback}
        </div>
      )}

      {/* Quick Filmstrip Selector below the 3D space */}
      <div className="mx-auto mt-5 max-w-7xl px-5 sm:px-8">
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {items.map((item, idx) => (
            <button
              key={"chip-" + item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/65 transition-all hover:border-[#E50914]/50 hover:bg-[#E50914]/12 hover:text-white"
            >
              <span className="font-mono text-[10px] text-white/35 group-hover:text-[#E50914]">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span>{item.title}</span>
              {favorites.includes(item.id) && (
                <Heart className="h-3 w-3 fill-[#E50914] text-[#E50914]" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* High-Res Lightbox Modal */}
      {selectedItem && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-2xl animate-fade-in sm:p-6"
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0b0b10] shadow-[0_36px_120px_rgba(0,0,0,0.9),0_0_60px_rgba(229,9,20,0.18)] animate-modal-in md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image Stage */}
            <div className="relative flex min-h-[300px] flex-1 items-center justify-center bg-[#050507] md:min-h-[520px]">
              <SmartImage
                src={selectedItem.image}
                alt={selectedItem.title}
                title={selectedItem.title}
                priority
                imgClassName="max-h-[60vh] md:max-h-[82vh] w-full object-contain"
              />

              {/* Prev / Next arrows inside image stage */}
              <button
                type="button"
                onClick={handleModalPrev}
                aria-label="Previous artwork"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur-md transition-all hover:border-[#E50914] hover:bg-[#E50914]/25"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleModalNext}
                aria-label="Next artwork"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur-md transition-all hover:border-[#E50914] hover:bg-[#E50914]/25"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Metadata & Actions Sidebar */}
            <div className="flex w-full flex-col justify-between gap-6 border-t border-white/10 bg-[#0b0b10] p-6 md:w-72 md:border-l md:border-t-0">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E50914]">
                    {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                    {String(items.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="Close modal"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white/75 transition-colors hover:border-white/30 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-white">
                  {selectedItem.title}
                </h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-white/45">
                  {selectedItem.category}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-white/60">
                  Part of the WASI-BAJWA Dark Gallery collection. Curated atmospheric artwork rendered inside the Stellar 3D space.
                </p>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => handleDownload(selectedItem)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E50914] px-4 py-3 text-sm font-medium text-white shadow-[0_10px_28px_rgba(229,9,20,0.35)] transition-all hover:bg-[#f21621] active:scale-[0.98]"
                >
                  <Download className="h-4 w-4" />
                  Download Artwork
                </button>

                <button
                  type="button"
                  onClick={() => toggleFavorite(selectedItem.id)}
                  className={cn(
                    "flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-all active:scale-[0.98]",
                    favorites.includes(selectedItem.id)
                      ? "border-[#E50914]/60 bg-[#E50914]/15 text-[#ff6b72]"
                      : "border-white/12 bg-white/[0.04] text-white/85 hover:border-white/25 hover:bg-white/[0.08]"
                  )}
                >
                  <Heart
                    className={cn(
                      "h-4 w-4",
                      favorites.includes(selectedItem.id) && "fill-current"
                    )}
                  />
                  {favorites.includes(selectedItem.id)
                    ? "Favourited"
                    : "Add to Favourites"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
