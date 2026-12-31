"use client";

import { useEffect, useRef } from "react";

const LINE_STEPS = 110;
const K = 0.46;

function smooth(value: number) {
  return value * value * (3 - 2 * value);
}

function getLineY(
  progress: number,
  index: number,
  offset: number,
  height: number,
  centerY: number,
  scale: number,
  time: number,
) {
  if (progress < K) {
    const amount = smooth(progress / K);
    let y =
      centerY +
      offset * height * 0.8 +
      Math.sin(progress * 11 + index * 2.7 + time) * 24 * scale +
      Math.sin(progress * 23 + index * 1.3 - time * 0.7) * 11 * scale;
    y += (centerY - y) * amount * amount;
    return y;
  }

  const amount = smooth((progress - K) / (1 - K));
  const phase = (progress - K) * 6 - time * 0.6;
  return (
    centerY +
    amount *
      (offset * height * 0.66 * Math.cos(phase) +
        Math.sin(phase * 0.7) * 16 * scale)
  );
}

export function HeroFlow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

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

    const draw = (milliseconds: number) => {
      if (width <= 0 || height <= 0) return;

      const root = document.documentElement;
      const styles = getComputedStyle(root);
      const foreground = styles.getPropertyValue("--fg").trim();
      const brand = styles.getPropertyValue("--brand").trim();
      if (!foreground || !brand) {
        throw new Error("The hero flow requires --fg and --brand colors.");
      }

      const lightMode = root.dataset.theme !== "dark";
      const time = reducedMotion ? 0 : milliseconds / 1400;
      const centerY = height / 2;
      const scale = height / 340;
      const lineCount = mobileViewport.matches ? 22 : 34;
      const gradient = context.createLinearGradient(0, 0, width, 0);
      gradient.addColorStop(0, `rgb(${foreground} / 0)`);
      gradient.addColorStop(0.2, `rgb(${foreground} / 0.55)`);
      gradient.addColorStop(K, `rgb(${brand})`);
      gradient.addColorStop(0.85, `rgb(${brand})`);
      gradient.addColorStop(1, `rgb(${brand} / 0)`);

      context.clearRect(0, 0, width, height);
      context.lineWidth = lightMode ? 1.1 : 1;
      context.lineCap = "round";

      for (let index = 0; index < lineCount; index += 1) {
        const offset = index / (lineCount - 1) - 0.5;
        const baseOpacity =
          0.45 +
          0.7 * offset * Math.sin((0.8 - K) * 6 - time * 0.6);
        const opacity = Math.min(
          0.85,
          Math.max(0.1, baseOpacity * (lightMode ? 1.15 : 1)),
        );

        context.beginPath();
        for (let step = 0; step <= LINE_STEPS; step += 1) {
          const progress = step / LINE_STEPS;
          const y = getLineY(
            progress,
            index,
            offset,
            height,
            centerY,
            scale,
            time,
          );
          const x = progress * width;
          if (step === 0) {
            context.moveTo(x, y);
          } else {
            context.lineTo(x, y);
          }
        }

        context.globalAlpha = opacity;
        context.strokeStyle = gradient;
        context.stroke();
        context.globalAlpha = 1;

        if (index % 3 === 0) {
          const dotProgress = (time * 0.11 + index * 0.137) % 1;
          const dotY = getLineY(
            dotProgress,
            index,
            offset,
            height,
            centerY,
            scale,
            time,
          );

          context.beginPath();
          context.arc(dotProgress * width, dotY, 2.2, 0, Math.PI * 2);
          context.globalAlpha = Math.sin(Math.PI * dotProgress);
          context.fillStyle = `rgb(${dotProgress < K ? foreground : brand})`;
          context.fill();
          context.globalAlpha = 1;
        }
      }

      context.beginPath();
      context.arc(K * width, centerY, 4, 0, Math.PI * 2);
      context.fillStyle = `rgb(${foreground})`;
      context.fill();
    };

    const stop = () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
    };

    const animate = (milliseconds: number) => {
      frameId = null;
      if (!isVisible || document.hidden) return;
      draw(milliseconds);
      if (!reducedMotion) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const start = () => {
      if (!isVisible || document.hidden || frameId !== null) return;
      draw(performance.now());
      if (!reducedMotion) {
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
      start();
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
            if (isVisible) {
              start();
            } else {
              stop();
            }
          });
    if (intersectionObserver) {
      intersectionObserver.observe(container);
    } else {
      isVisible = true;
      start();
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };
    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      stop();
      start();
    };
    const handleResize = () => {
      resize(container.clientWidth, container.clientHeight);
    };
    const redrawForTheme = () => {
      if (isVisible && !document.hidden) draw(performance.now());
    };

    const themeObserver = new MutationObserver(redrawForTheme);
    themeObserver.observe(document.documentElement, { attributes: true });
    motionPreference.addEventListener("change", handleMotionChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("resize", handleResize);

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver?.disconnect();
      themeObserver.disconnect();
      motionPreference.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="h-[220px] w-full lg:h-[460px]"
      ref={containerRef}
    >
      <canvas
        aria-hidden="true"
        className="block h-full w-full"
        ref={canvasRef}
      />
    </div>
  );
}
