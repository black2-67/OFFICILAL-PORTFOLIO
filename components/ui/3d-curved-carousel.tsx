"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SmartImage } from "./smart-image";
import { cn } from "@/lib/utils";
import { img } from "@/lib/images";

export interface LensSlide {
  kicker: string;
  title: string;
  caption: string;
  image: string;
}

interface CurvedLensCarouselProps {
  slides: LensSlide[];
  label?: string;
  className?: string;
}

const DEFAULT_SLIDES: LensSlide[] = [
  {
    kicker: "Websites",
    title: "High-Speed Web Architecture",
    caption: "200+ responsive sites engineered for speed, clarity, and visual impact.",
    image: img("/images/gallery/gallery-4.jpg"),
  },
  {
    kicker: "Android Apps",
    title: "Native & Modern Mobile Builds",
    caption: "150+ Android applications crafted with smooth UX and reliable performance.",
    image: img("/images/gallery/gallery-11.jpg"),
  },
  {
    kicker: "UI Design",
    title: "Dark Glass & Precision Systems",
    caption: "Calm, crisp interfaces inspired by cinema, depth, and tactile feedback.",
    image: img("/images/gallery/gallery-16.jpg"),
  },
];

function createCoverTexture(
  src: string,
  title: string,
  onReady: (tex: THREE.CanvasTexture) => void
): () => void {
  const width = 960;
  const height = 640;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  const drawFallback = () => {
    if (!ctx) return;
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#121218");
    grad.addColorStop(1, "#070709");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    const glow = ctx.createRadialGradient(
      width * 0.5,
      height * 0.42,
      20,
      width * 0.5,
      height * 0.42,
      width * 0.45
    );
    glow.addColorStop(0, "rgba(229, 9, 20, 0.36)");
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.font = "600 42px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(title, width / 2, height / 2);
  };

  drawFallback();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  onReady(texture);

  let cancelled = false;
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    if (cancelled || !ctx) return;
    const imgRatio = img.width / img.height;
    const targetRatio = width / height;
    let drawW = width;
    let drawH = height;
    let offsetX = 0;
    let offsetY = 0;

    if (imgRatio > targetRatio) {
      drawW = height * imgRatio;
      offsetX = (width - drawW) / 2;
    } else {
      drawH = width / imgRatio;
      offsetY = (height - drawH) * 0.25;
    }

    ctx.fillStyle = "#08080b";
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

    // Subtle cinema gradient vignette
    const v = ctx.createLinearGradient(0, 0, 0, height);
    v.addColorStop(0, "rgba(5,5,5,0.12)");
    v.addColorStop(0.55, "rgba(5,5,5,0.02)");
    v.addColorStop(1, "rgba(5,5,5,0.68)");
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, width, height);

    // Crisp glass edge border
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, width - 4, height - 4);

    texture.needsUpdate = true;
  };
  img.src = src;

  return () => {
    cancelled = true;
    texture.dispose();
  };
}

function canUseWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export default function CurvedLensCarousel({
  slides: incomingSlides,
  label = "WASI-BAJWA — Featured Work",
  className,
}: CurvedLensCarouselProps) {
  const slides = incomingSlides.length > 0 ? incomingSlides : DEFAULT_SLIDES;
  const count = slides.length;

  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [webglReady, setWebglReady] = useState<boolean>(() => canUseWebGL());
  const [isDragging, setIsDragging] = useState(false);

  const carouselRef = useRef({
    targetOffset: 0,
    currentOffset: 0,
    velocity: 0,
    dragging: false,
    startX: 0,
    startOffset: 0,
    lastReportedIndex: 0,
  });

  const goToIndex = useCallback(
    (nextIdx: number) => {
      const s = carouselRef.current;
      const wrapped = ((nextIdx % count) + count) % count;
      const currentWrapped =
        ((Math.round(s.targetOffset) % count) + count) % count;
      let delta = wrapped - currentWrapped;
      if (delta > count / 2) delta -= count;
      if (delta < -count / 2) delta += count;
      s.targetOffset += delta;
      setActiveIndex(wrapped);
    },
    [count]
  );

  const handleNext = useCallback(() => {
    carouselRef.current.targetOffset += 1;
    const wrapped =
      ((Math.round(carouselRef.current.targetOffset) % count) + count) % count;
    setActiveIndex(wrapped);
  }, [count]);

  const handlePrev = useCallback(() => {
    carouselRef.current.targetOffset -= 1;
    const wrapped =
      ((Math.round(carouselRef.current.targetOffset) % count) + count) % count;
    setActiveIndex(wrapped);
  }, [count]);

  // Mount Three.js curved cylinder lens renderer
  useEffect(() => {
    if (!webglReady) return;

    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => setWebglReady(false));
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 100);
    camera.position.set(0, 0.08, 7.6);

    container.innerHTML = "";
    container.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";

    const updateSize = () => {
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 440;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = w < 640 ? 9.6 : w < 1024 ? 8.4 : 7.5;
      camera.updateProjectionMatrix();
    };
    updateSize();

    // Shared curved card geometry (bent around a horizontal cylinder like a camera lens)
    const cardWidth = 4.2;
    const cardHeight = 2.75;
    const radius = 8.4;
    const segX = 32;
    const geometry = new THREE.PlaneGeometry(cardWidth, cardHeight, segX, 1);
    const posAttr = geometry.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      const angle = x / radius;
      posAttr.setX(i, Math.sin(angle) * radius);
      posAttr.setZ(i, (1 - Math.cos(angle)) * -radius * 0.62);
      posAttr.setY(i, y);
    }
    geometry.computeVertexNormals();

    const disposers: Array<() => void> = [];
    const meshes: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>[] = [];

    slides.forEach((slide, idx) => {
      const mat = new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 1,
        side: THREE.FrontSide,
      });

      const disposeTex = createCoverTexture(slide.image, slide.title, (tex) => {
        mat.map = tex;
        mat.needsUpdate = true;
      });
      disposers.push(disposeTex);

      const mesh = new THREE.Mesh(geometry, mat);
      mesh.userData = { index: idx };
      scene.add(mesh);
      meshes.push(mesh);
    });

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglReady(false);
    };
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    const animate = () => {
      const s = carouselRef.current;

      if (!s.dragging) {
        s.currentOffset += (s.targetOffset - s.currentOffset) * 0.085;
      } else {
        s.currentOffset += (s.targetOffset - s.currentOffset) * 0.24;
      }

      const wrappedIndex =
        ((Math.round(s.currentOffset) % count) + count) % count;
      if (wrappedIndex !== s.lastReportedIndex) {
        s.lastReportedIndex = wrappedIndex;
        setActiveIndex(wrappedIndex);
      }

      const stepAngle = 0.56;
      const arcRadius = 7.6;

      meshes.forEach((mesh, i) => {
        let diff = i - s.currentOffset;
        while (diff > count / 2) diff -= count;
        while (diff < -count / 2) diff += count;

        const absDiff = Math.abs(diff);
        const theta = diff * stepAngle;

        mesh.position.x = Math.sin(theta) * arcRadius;
        mesh.position.z = Math.cos(theta) * arcRadius - arcRadius;
        mesh.position.y = prefersReduced ? 0 : Math.sin(diff * 0.9) * -0.06;

        // Bend cards inward to hug the lens cylinder
        mesh.rotation.y = -theta * 0.92;
        mesh.rotation.z = 0;

        const scale = Math.max(0.72, 1.04 - absDiff * 0.14);
        mesh.scale.set(scale, scale, 1);

        const visibility = Math.max(0, 1 - Math.max(0, absDiff - 1.2) * 0.72);
        mesh.visible = absDiff < 2.8;
        mesh.material.opacity = visibility * Math.max(0.32, 1 - absDiff * 0.34);

        const tint = Math.max(0.42, 1 - absDiff * 0.26);
        mesh.material.color.setRGB(tint, tint, tint);
      });

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener(
        "webglcontextlost",
        handleContextLost
      );
      disposers.forEach((fn) => fn());
      meshes.forEach((m) => m.material.dispose());
      geometry.dispose();
      renderer.dispose();
    };
  }, [slides, count, webglReady]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = carouselRef.current;
    s.dragging = true;
    s.startX = e.clientX;
    s.startOffset = s.targetOffset;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = carouselRef.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.startX;
    s.targetOffset = s.startOffset - dx / 220;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = carouselRef.current;
    if (!s.dragging) return;
    s.dragging = false;
    s.targetOffset = Math.round(s.targetOffset);
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const activeSlide = slides[activeIndex] ?? slides[0];

  return (
    <div
      className={cn("relative w-full overflow-hidden", className)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") handleNext();
        if (e.key === "ArrowLeft") handlePrev();
      }}
      aria-label={label}
    >
      {/* Subtle lens ambient backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(229,9,20,0.22),rgba(80,10,32,0.1)_48%,transparent_76%)] blur-3xl"
      />

      {/* Top header strip */}
      <div className="mx-auto mb-6 flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 sm:px-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#E50914]">
            {label}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Curved Lens Showcase
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs tracking-[0.18em] text-white/75 backdrop-blur-md">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-white/85 backdrop-blur-md transition-all hover:border-[#E50914]/60 hover:bg-[#E50914]/15 active:scale-95"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-white/85 backdrop-blur-md transition-all hover:border-[#E50914]/60 hover:bg-[#E50914]/15 active:scale-95"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Stage: WebGL Cylinder Lens OR Plain Image Fallback */}
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={cn(
          "relative mx-auto h-[320px] w-full max-w-[1440px] select-none touch-pan-y sm:h-[420px] lg:h-[470px]",
          isDragging ? "cursor-grabbing" : "cursor-grab"
        )}
      >
        {webglReady ? (
          <div ref={containerRef} className="h-full w-full" />
        ) : (
          <div className="flex h-full w-full items-center justify-center px-6">
            <div className="relative h-[88%] w-full max-w-2xl overflow-hidden rounded-3xl border border-white/12 bg-[#0c0c10] shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
              <SmartImage
                src={activeSlide.image}
                alt={activeSlide.title}
                title={activeSlide.title}
                imgClassName="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            </div>
          </div>
        )}

        {/* Edge fade masks so cards dissolve smoothly into #050505 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#050505] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#050505] to-transparent sm:w-28"
        />
      </div>

      {/* Synchronized Caption & Progress Dots */}
      <div className="mx-auto mt-4 max-w-3xl px-5 text-center sm:px-8">
        <div
          key={activeSlide.title}
          className="animate-fade-in space-y-2.5"
        >
          <span className="inline-flex items-center rounded-full border border-[#E50914]/35 bg-[#E50914]/12 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.22em] text-[#ff5c64]">
            {activeSlide.kicker}
          </span>
          <h3 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {activeSlide.title}
          </h3>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
            {activeSlide.caption}
          </p>
        </div>

        {/* Clickable progress indicators */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.kicker + idx}
                type="button"
                onClick={() => goToIndex(idx)}
                aria-label={`Go to ${slide.kicker}`}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  isActive
                    ? "w-10 bg-[#E50914] shadow-[0_0_16px_rgba(229,9,20,0.65)]"
                    : "w-2 bg-white/20 hover:bg-white/40"
                )}
              />
            );
          })}
        </div>

        {/* Quick category pills */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={"pill-" + slide.kicker + idx}
                type="button"
                onClick={() => goToIndex(idx)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-wide transition-all",
                  isActive
                    ? "border-[#E50914]/60 bg-[#E50914]/15 text-white shadow-[0_0_20px_rgba(229,9,20,0.2)]"
                    : "border-white/10 bg-white/[0.03] text-white/55 hover:border-white/25 hover:text-white/85"
                )}
              >
                {slide.kicker}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
