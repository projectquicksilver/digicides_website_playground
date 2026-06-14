"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { CaseFileRegion } from "@/lib/case-file-types";

interface CaseFileLightboxProps {
  region: CaseFileRegion;
  onClose: () => void;
  onPointerEnter?: () => void;
  onPointerLeave?: () => void;
}

export function CaseFileLightbox({
  region,
  onClose,
  onPointerEnter,
  onPointerLeave,
}: CaseFileLightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    closeRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  function showPrev() {
    setActiveIndex((i) => (i - 1 + region.images.length) % region.images.length);
  }

  function showNext() {
    setActiveIndex((i) => (i + 1) % region.images.length);
  }

  const { x, y, width, height } = region.rect;
  const popupWidth = Math.min(Math.max(width * 1.6, 28), 60);
  const popupHeight = Math.min(Math.max(height * 1.6, 28), 70);
  const centerX = x + width / 2;
  const centerY = y + height / 2;
  const left = Math.min(Math.max(centerX - popupWidth / 2, 1), 99 - popupWidth);
  const top = Math.min(Math.max(centerY - popupHeight / 2, 1), 99 - popupHeight);

  return (
    <>
      <motion.div
        className="absolute inset-0 z-40 bg-black/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        onMouseEnter={onPointerEnter}
        onMouseLeave={onPointerLeave}
        aria-hidden="true"
      />

      <motion.div
        className="absolute z-50 overflow-hidden rounded-xl border border-amber-400/40 bg-[#0a0a0c] shadow-2xl"
        style={{
          left: `${left}%`,
          top: `${top}%`,
          width: `${popupWidth}%`,
          height: `${popupHeight}%`,
        }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.92 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        onMouseEnter={onPointerEnter}
        onMouseLeave={onPointerLeave}
        role="dialog"
        aria-modal="true"
        aria-label={region.label}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={region.images[activeIndex]}
          alt={region.label}
          className="h-full w-full object-contain bg-black"
        />

        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close"
          className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-black/50 text-sm text-neutral-200 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span aria-hidden="true">✕</span>
        </button>

        {region.images.length > 1 && (
          <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-2">
            <button
              onClick={showPrev}
              aria-label="Previous image"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-black/50 text-sm text-neutral-200 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span aria-hidden="true">‹</span>
            </button>
            <button
              onClick={showNext}
              aria-label="Next image"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-black/50 text-sm text-neutral-200 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span aria-hidden="true">›</span>
            </button>
          </div>
        )}
      </motion.div>
    </>
  );
}
