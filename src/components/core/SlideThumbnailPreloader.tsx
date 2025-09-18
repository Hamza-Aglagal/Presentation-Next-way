/** Start: This code should always be kept as is */
import React, { useEffect, useRef } from "react";
import { PPTSlide } from "@/types/ppt";
import { snapdom, preCache } from "@zumer/snapdom";
import type { SnapdomResult } from "@/types/snapdom";
import type { SlideAnimationAPI } from "@/hooks/useSlideAnimation";

interface SlideThumbnailPreloaderProps {
  slides: PPTSlide[];
  onSnapshot: (slideId: string, dataUrl: string) => void;
  /** Map of already captured thumbnails to avoid duplicates */
  existing?: Record<string, string>;
}

// Helper: schedule a task in next animation frame with an optional delay
const schedule = (fn: () => void, delay = 0) => {
  if (delay > 0) {
    setTimeout(() => requestAnimationFrame(fn), delay);
  } else {
    requestAnimationFrame(fn);
  }
};

/**
 * Renders each slide off-screen once and captures a PNG thumbnail via snapdom.
 * The rendered nodes are hidden from user (sr-only) but remain in the DOM long enough for capture.
 */
export const SlideThumbnailPreloader: React.FC<SlideThumbnailPreloaderProps> = ({ slides, onSnapshot, existing = {} }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const captureSlides = async () => {
      // Pre-cache fonts and images for better snapdom performance
      try {
        await preCache(containerRef.current!, { embedFonts: true });
      } catch {
        // Continue even if preCache fails
      }

      // Sequentially process slides to avoid blocking the main thread
      const pending = slides.filter((s) => !existing[s.id]);

      const processNext = async () => {
        if (pending.length === 0) return;

        const slide = pending.shift()!;
        const el = containerRef.current!.querySelector(`[data-preload-id="${slide.id}"]`);
        if (el) {
          try {
            const res = (await snapdom(el as HTMLElement)) as SnapdomResult;
            const img = await res.toPng();

            if (img.decode) {
              try {
                await img.decode();
              } catch {
                /* ignore */
              }
            }

            const canvas = document.createElement("canvas");
            canvas.width = 320;
            canvas.height = 180;
            const ctx = canvas.getContext("2d");
            if (ctx) {
              ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
              const dataUrl = canvas.toDataURL("image/png");
              onSnapshot(slide.id, dataUrl);
            }
          } catch (err) {
            console.error(`Thumbnail capture failed for ${slide.id}:`, err);
          }
        }

        // Schedule next slide after a short pause to keep UI responsive
        schedule(processNext, 16); // ~1 frame (16ms)
      };

      // Kick off processing in next frame to ensure UI is idle
      schedule(processNext);
    };

    // Start capture after a short delay to allow DOM to stabilize
    const timer = setTimeout(() => schedule(captureSlides), 500);
    return () => clearTimeout(timer);
  }, [slides, onSnapshot, existing]);

  return (
    <div ref={containerRef} style={{ position: "absolute", left: -9999, top: -9999, width: 0, height: 0, overflow: "hidden" }}>
      {slides.map((slide) => (
        <div key={slide.id} data-preload-id={slide.id} style={{ width: 1280, height: 720 }}>
          {slide.component ? <ThumbnailSlideWrapper>{React.createElement(slide.component)}</ThumbnailSlideWrapper> : null}
        </div>
      ))}
    </div>
  );
};

// wrapper component, disable animation API registration
const ThumbnailSlideWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  React.useEffect(() => {
    // save the original global API
    const originalAPI = window.currentSlideAnimationAPI;

    // create a empty mock API to replace
    const mockAPI = {
      addElement: () => mockAPI,
      setMode: () => mockAPI,
      startGrouped: () => mockAPI,
      start: () => {},
      nextGroup: () => {},
      emphasis: () => {},
      exit: () => {},
      reset: () => {},
      skip: () => {},
      getCurrentGroup: () => 0,
      getTotalGroups: () => 0,
      isAllGroupsComplete: () => true,
      isEmphasisComplete: () => true,
      isExitComplete: () => true,
      onEnterComplete: () => {},
      onEmphasisComplete: () => {},
      onExitComplete: () => {},
      onGroupComplete: () => {},
    } as unknown as SlideAnimationAPI;

    // temporarily replace the global API
    window.currentSlideAnimationAPI = mockAPI;

    return () => {
      // restore the original API
      window.currentSlideAnimationAPI = originalAPI;
    };
  }, []);

  return <>{children}</>;
};
/* End: This code should always be kept as is */
