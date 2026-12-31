"use client";

import Image from "next/image";
import {
  AppWindow,
  LayoutDashboard,
  RefreshCw,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { HeroFlowItem } from "@/content/home";

const LINE_STEPS = 110;
const SERVICE_DURATION = 3600;

const serviceIcons = {
  "web-development": AppWindow,
  "business-automation": RefreshCw,
  "mobile-app-development": Smartphone,
  "web-application": LayoutDashboard,
} satisfies Partial<Record<HeroFlowItem["slug"], LucideIcon>>;

type Interaction = {
  hoveredIndex: number | null;
  focusedIndex: number | null;
};

function smooth(value: number) {
  return value * value * (3 - 2 * value);
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function getTangleY(
  progress: number,
  index: number,
  offset: number,
  height: number,
  centerY: number,
  scale: number,
  time: number,
) {
  const amount = smooth(progress);
  let y =
    centerY +
    offset * height * 0.8 +
    Math.sin(progress * 11 + index * 2.7 + time) * 24 * scale +
    Math.sin(progress * 23 + index * 1.3 - time * 0.7) * 11 * scale;
  y += (centerY - y) * amount * amount;
  return y;
}

function getLaneY(
  progress: number,
  laneY: number,
  centerY: number,
  offset: number,
  scale: number,
  time: number,
  lane: number,
) {
  return (
    centerY +
    (laneY - centerY) * smooth(Math.min(1, progress / 0.8)) +
    offset *
      6 *
      scale *
      Math.sin(Math.PI * progress) *
      Math.cos(progress * 5 - time * 0.8 + lane)
  );
}

function getServiceIcon(slug: HeroFlowItem["slug"]) {
  const Icon = serviceIcons[slug];
  if (!Icon) {
    throw new Error(`No hero flow icon is configured for "${slug}".`);
  }
  return Icon;
}

export function HeroFlow({ services }: { services: readonly HeroFlowItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const problemPillRef = useRef<HTMLSpanElement>(null);
  const drawRef = useRef<() => void>(() => {});
  const interactionRef = useRef<Interaction>({
    hoveredIndex: null,
    focusedIndex: null,
  });
  const [interaction, setInteraction] = useState<Interaction>({
    hoveredIndex: null,
    focusedIndex: null,
  });
  const [loopVisual, setLoopVisual] = useState({
    index: 0,
    nodeActive: false,
  });

  const updateInteraction = (
    field: keyof Interaction,
    index: number | null,
  ) => {
    const next = { ...interactionRef.current, [field]: index };
    interactionRef.current = next;
    setInteraction(next);
    drawRef.current();
  };

  const heldIndex = interaction.focusedIndex ?? interaction.hoveredIndex;
  const activeIndex = heldIndex ?? loopVisual.index;
  const activeService = services[activeIndex];
  const nodeActive = heldIndex !== null || loopVisual.nodeActive;

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const context = canvas.getContext("2d");
    if (!context) {
      throw new Error("The hero flow requires a 2D canvas context.");
    }

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const mobileViewport = window.matchMedia("(max-width: 639px)");
    let reducedMotion = motionPreference.matches;
    let isVisible = false;
    let frameId: number | null = null;
    let width = 0;
    let height = 0;
    let animationTime = 0;
    let loopTime = 0;
    let lastFrameTime: number | null = null;
    let lastVisualIndex = -1;
    let lastNodeActive = false;

    const draw = () => {
      if (width <= 0 || height <= 0) return;

      const root = document.documentElement;
      const styles = getComputedStyle(root);
      const foreground = styles.getPropertyValue("--fg").trim();
      const brand = styles.getPropertyValue("--brand").trim();
      if (!foreground || !brand) {
        throw new Error("The hero flow requires --fg and --brand colors.");
      }

      const lightMode = root.dataset.theme !== "dark";
      const mobile = mobileViewport.matches;
      const centerY = height / 2;
      const scale = height / 340;
      const tangentX = mobile
        ? width * 0.34
        : Math.max(width * 0.36, Math.min(width * 0.44, width - 440));
      const nodeX = width - (mobile ? 104 : 110);
      const laneEndX = nodeX - 20;
      const lineCount = mobile ? 18 : 28;
      const laneLineCount = mobile ? 5 : 7;
      const time = reducedMotion ? 0 : animationTime / 1400;
      const lineBoost = lightMode ? 1.15 : 1;
      const progress = reducedMotion
        ? 0.2
        : (loopTime % SERVICE_DURATION) / SERVICE_DURATION;
      const loopIndex = reducedMotion
        ? 0
        : Math.floor(loopTime / SERVICE_DURATION) % services.length;
      const heldService =
        interactionRef.current.focusedIndex ??
        interactionRef.current.hoveredIndex;
      const selectedIndex = heldService ?? loopIndex;
      const isHeld = heldService !== null;
      const activeNode =
        isHeld || reducedMotion || progress > 0.82;
      const activeLane = isHeld || reducedMotion || progress > 0.5;

      if (
        selectedIndex !== lastVisualIndex ||
        activeNode !== lastNodeActive
      ) {
        lastVisualIndex = selectedIndex;
        lastNodeActive = activeNode;
        setLoopVisual({ index: selectedIndex, nodeActive: activeNode });
      }

      const gradient = context.createLinearGradient(0, 0, tangentX, 0);
      gradient.addColorStop(0, `rgb(${foreground} / 0)`);
      gradient.addColorStop(0.3, `rgb(${foreground} / ${0.4 * lineBoost})`);
      gradient.addColorStop(1, `rgb(${brand})`);

      context.clearRect(0, 0, width, height);
      context.lineWidth = 1;
      context.lineCap = "round";

      for (let index = 0; index < lineCount; index += 1) {
        const offset = index / (lineCount - 1) - 0.5;
        context.beginPath();
        for (let step = 0; step <= LINE_STEPS; step += 1) {
          const sample = step / LINE_STEPS;
          const x = sample * tangentX;
          const y = getTangleY(
            sample,
            index,
            offset,
            height,
            centerY,
            scale,
            time,
          );
          if (step === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.globalAlpha = 1;
        context.strokeStyle = gradient;
        context.stroke();
        context.globalAlpha = 1;
      }

      for (let lane = 0; lane < services.length; lane += 1) {
        const laneY = height * (0.14 + 0.24 * lane);
        const laneIsActive = lane === selectedIndex && activeLane;
        const opacity = (laneIsActive ? 0.75 : 0.2) * (lightMode ? 1.15 : 1);
        context.globalAlpha = opacity;
        context.strokeStyle = `rgb(${brand})`;

        for (let line = 0; line < laneLineCount; line += 1) {
          const offset = line - (laneLineCount - 1) / 2;
          context.beginPath();
          for (let step = 0; step <= LINE_STEPS; step += 1) {
            const sample = step / LINE_STEPS;
            const x = tangentX + sample * (laneEndX - tangentX);
            const y = getLaneY(
              sample,
              laneY,
              centerY,
              offset,
              scale,
              time,
              lane,
            );
            if (step === 0) context.moveTo(x, y);
            else context.lineTo(x, y);
          }
          context.stroke();
        }
        context.globalAlpha = 1;
      }

      if (progress >= 0.45 && progress <= 0.55) {
        const pulseProgress = (progress - 0.45) / 0.1;
        const pulseOpacity =
          Math.sin(Math.PI * pulseProgress) * 0.35 * (lightMode ? 1.15 : 1);
        context.beginPath();
        context.arc(
          tangentX,
          centerY,
          28 + pulseProgress * 14,
          0,
          Math.PI * 2,
        );
        context.strokeStyle = `rgb(${brand} / ${pulseOpacity})`;
        context.lineWidth = 2;
        context.stroke();
        context.lineWidth = 1;
      }

      if (activeLane && progress > 0.5 && progress <= 0.85) {
        const dotProgress = clamp((progress - 0.5) / 0.35, 0, 1);
        const laneY = height * (0.14 + 0.24 * selectedIndex);
        const x = tangentX + dotProgress * (laneEndX - tangentX);
        const y = getLaneY(
          dotProgress,
          laneY,
          centerY,
          0,
          scale,
          time,
          selectedIndex,
        );
        context.beginPath();
        context.arc(x, y, 5, 0, Math.PI * 2);
        context.globalAlpha = 1;
        context.fillStyle = `rgb(${brand})`;
        context.fill();
        context.globalAlpha = 1;
      }

      const pill = problemPillRef.current;
      if (pill) {
        if (reducedMotion || progress < 0.45) {
          const pillProgress = progress / 0.45;
          const easedProgress = smooth(pillProgress);
          const half = pill.getBoundingClientRect().width / 2;
          const startY = height * 0.22;
          const opacity = reducedMotion
            ? 1
            : clamp(
                Math.min(pillProgress / 0.12, (1 - pillProgress) / 0.25),
                0,
                1,
              );
          const endX = Math.max(half, tangentX - half - 32);
          pill.style.left = `${
            reducedMotion ? half : half + (endX - half) * easedProgress
          }px`;
          pill.style.top = `${
            reducedMotion
              ? startY
              : startY + (centerY - startY) * easedProgress
          }px`;
          pill.style.opacity = `${opacity}`;
        } else {
          pill.style.opacity = "0";
        }
      }
    };
    drawRef.current = () => {
      if (isVisible && !document.hidden) draw();
    };

    const stop = () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
      lastFrameTime = null;
    };

    const animate = (timestamp: number) => {
      frameId = null;
      if (!isVisible || document.hidden) {
        lastFrameTime = null;
        return;
      }

      if (lastFrameTime !== null) {
        const delta = timestamp - lastFrameTime;
        animationTime += delta;
        if (
          interactionRef.current.focusedIndex === null &&
          interactionRef.current.hoveredIndex === null
        ) {
          loopTime += delta;
        }
      }
      lastFrameTime = timestamp;
      if (isVisible && !document.hidden) draw();
      if (!reducedMotion) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const start = () => {
      if (!isVisible || document.hidden) return;
      draw();
      if (!reducedMotion && frameId === null) {
        lastFrameTime = null;
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const resize = (nextWidth: number, nextHeight: number) => {
      width = nextWidth;
      height = nextHeight;
      if (width <= 0 || height <= 0) return;

      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const pixelWidth = Math.round(width * pixelRatio);
      const pixelHeight = Math.round(height * pixelRatio);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      context.setTransform(
        canvas.width / width,
        0,
        0,
        canvas.height / height,
        0,
        0,
      );
      if (isVisible && !document.hidden) draw();
    };

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) resize(entry.contentRect.width, entry.contentRect.height);
    });
    resizeObserver.observe(container);

    const intersectionObserver =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) => {
            isVisible = entry.isIntersecting;
            if (isVisible) start();
            else stop();
          });
    if (intersectionObserver) {
      intersectionObserver.observe(container);
    } else {
      isVisible = true;
      start();
    }

    const handleVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };
    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      stop();
      if (reducedMotion) {
        animationTime = 0;
        loopTime = 0;
      }
      start();
    };
    const handleResize = () => {
      resize(container.clientWidth, container.clientHeight);
    };
    const redrawForTheme = () => {
      if (isVisible && !document.hidden) draw();
    };

    const themeObserver = new MutationObserver(redrawForTheme);
    themeObserver.observe(document.documentElement, { attributes: true });
    motionPreference.addEventListener("change", handleMotionChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("resize", handleResize);

    return () => {
      stop();
      drawRef.current = () => {};
      resizeObserver.disconnect();
      intersectionObserver?.disconnect();
      themeObserver.disconnect();
      motionPreference.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("resize", handleResize);
    };
  }, [services]);

  return (
    <div
      className="hero-flow-stage relative isolate h-[300px] w-full sm:h-[340px] lg:h-[460px]"
      ref={containerRef}
    >
      <canvas
        aria-hidden="true"
        className="absolute inset-0 z-0 block h-full w-full"
        ref={canvasRef}
      />
      <span
        aria-hidden="true"
        className="absolute z-10 inline-flex -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-brand bg-bg px-3 py-1 font-body text-[13px] text-fg"
        ref={problemPillRef}
      >
        {activeService.problem}
      </span>
      <div
        aria-hidden="true"
        className="hero-flow-logo absolute top-1/2 z-20 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-brand bg-band-fg"
      >
        <Image
          alt=""
          aria-hidden="true"
          className="size-[34px]"
          draggable={false}
          height={34}
          src="/brand/favicon-source.png"
          width={34}
        />
      </div>
      {services.map((service, index) => {
        const Icon = getServiceIcon(service.slug);
        const isActive = index === activeIndex;
        const isNodeActive = isActive && nodeActive;

        return (
          <a
            aria-label={`${service.label}: ${service.problem}`}
            className="hero-flow-node absolute z-30 flex min-h-11 -translate-y-1/2 items-center gap-2 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            href={`/services/${service.slug}`}
            key={service.slug}
            onBlur={() => updateInteraction("focusedIndex", null)}
            onFocus={() => updateInteraction("focusedIndex", index)}
            onMouseEnter={() => updateInteraction("hoveredIndex", index)}
            onMouseLeave={() => updateInteraction("hoveredIndex", null)}
            style={{ top: `${14 + 24 * index}%` }}
          >
            <span
              className="flex size-10 shrink-0 items-center justify-center rounded-full border border-brand"
              style={{
                backgroundColor: isNodeActive
                  ? "rgb(var(--brand))"
                  : "rgb(var(--bg))",
                color: isNodeActive
                  ? "rgb(var(--brand-fg))"
                  : "rgb(var(--brand))",
              }}
            >
              <Icon aria-hidden="true" size={18} strokeWidth={1.75} />
            </span>
            <span
              className={`whitespace-nowrap font-body text-[13px] text-fg ${
                isNodeActive ? "font-semibold" : "font-medium"
              }`}
            >
              {service.label}
            </span>
          </a>
        );
      })}
    </div>
  );
}
