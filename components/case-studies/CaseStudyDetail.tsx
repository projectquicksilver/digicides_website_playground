"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import type { CaseStudy } from "@/lib/case-studies";

interface CaseStudyDetailProps {
  study: CaseStudy;
  onClose: () => void;
}

export function CaseStudyDetail({ study, onClose }: CaseStudyDetailProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    videoRef.current?.play().catch(() => {});

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <motion.div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        layoutId={`case-card-${study.id}`}
        className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0c]"
        transition={{ type: "spring", stiffness: 140, damping: 20 }}
        role="dialog"
        aria-modal="true"
        aria-label={`${study.title} case study`}
      >
        <div className="relative aspect-video w-full">
          {study.media.mp4 || study.media.webm ? (
            <video
              ref={videoRef}
              className="absolute inset-0 h-full w-full object-cover"
              muted
              loop
              playsInline
              autoPlay
              poster={study.media.poster}
            >
              {study.media.webm && (
                <source src={study.media.webm} type="video/webm" />
              )}
              {study.media.mp4 && (
                <source src={study.media.mp4} type="video/mp4" />
              )}
            </video>
          ) : (
            <img
              src={study.media.poster}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-black/10 to-transparent" />
        </div>

        <div className="p-6 md:p-10">
          <span
            className="text-xs font-semibold uppercase tracking-[0.22em]"
            style={{ color: study.accent }}
          >
            {study.tag}
          </span>
          <h2 className="mt-3 text-2xl md:text-4xl font-semibold tracking-tight text-neutral-100">
            {study.title}
          </h2>
          <p className="mt-2 text-sm md:text-base text-neutral-400 max-w-2xl">
            {study.name}
          </p>
          <p className="mt-5 text-sm md:text-base text-neutral-300 max-w-2xl leading-relaxed">
            {study.description}
          </p>
        </div>

        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close case study"
          className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/40 text-neutral-200 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span aria-hidden="true">✕</span>
        </button>
      </motion.div>
    </motion.div>
  );
}
