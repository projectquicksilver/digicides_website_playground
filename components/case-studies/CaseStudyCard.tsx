"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionStyle,
} from "framer-motion";
import type { CaseStudy } from "@/lib/case-studies";
import styles from "./CaseStudyCard.module.css";

const MAX_TILT = 7; // degrees — stays within the 5-8deg premium range
const SPRING = { stiffness: 150, damping: 18, mass: 0.6 };

interface CaseStudyCardProps {
  study: CaseStudy;
  onOpen?: (id: string) => void;
}

export function CaseStudyCard({ study, onOpen }: CaseStudyCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Normalized pointer position, -0.5 .. 0.5 across the card
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(py, [-0.5, 0.5], [MAX_TILT, -MAX_TILT]),
    SPRING
  );
  const rotateY = useSpring(
    useTransform(px, [-0.5, 0.5], [-MAX_TILT, MAX_TILT]),
    SPRING
  );
  const scale = useSpring(1, SPRING);

  // Parallax travel per layer (px)
  const backdropX = useSpring(useTransform(px, [-0.5, 0.5], [-10, 10]), SPRING);
  const backdropY = useSpring(useTransform(py, [-0.5, 0.5], [-10, 10]), SPRING);
  const mediaX = useSpring(useTransform(px, [-0.5, 0.5], [-18, 18]), SPRING);
  const mediaY = useSpring(useTransform(py, [-0.5, 0.5], [-18, 18]), SPRING);
  const contentX = useSpring(useTransform(px, [-0.5, 0.5], [10, -10]), SPRING);
  const contentY = useSpring(useTransform(py, [-0.5, 0.5], [6, -6]), SPRING);

  // Dynamic shadow that grows and shifts opposite the tilt
  const shadowX = useSpring(useTransform(px, [-0.5, 0.5], [24, -24]), SPRING);
  const shadowY = useSpring(useTransform(py, [-0.5, 0.5], [18, -18]), SPRING);
  const shadowBlur = useSpring(30, SPRING);
  const shadowOpacity = useSpring(0.35, SPRING);

  const boxShadow = useTransform(
    [shadowX, shadowY, shadowBlur, shadowOpacity],
    ([x, y, blur, opacity]) =>
      `${x}px ${y}px ${blur}px rgba(0, 0, 0, ${opacity})`
  );

  // Glare position as CSS custom properties
  const glareX = useTransform(px, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(py, [-0.5, 0.5], ["0%", "100%"]);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || e.pointerType === "touch") return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handlePointerEnter(e: React.PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion) return;
    if (e.pointerType !== "touch") {
      scale.set(1.025);
      shadowBlur.set(60);
      shadowOpacity.set(0.5);
    }
  }

  function handlePointerLeave() {
    px.set(0);
    py.set(0);
    scale.set(1);
    shadowBlur.set(30);
    shadowOpacity.set(0.35);
  }

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion) return;
    if (e.pointerType === "touch") {
      scale.set(0.985);
      shadowBlur.set(20);
      shadowOpacity.set(0.3);
    }
  }

  function handlePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "touch") {
      scale.set(1);
      shadowBlur.set(30);
      shadowOpacity.set(0.35);
    }
  }

  // Pause / resume video based on viewport visibility
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function open() {
    onOpen?.(study.id);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open();
    }
  }

  return (
    <div className={styles.scene}>
      <motion.div
        ref={cardRef}
        className={styles.card}
        style={
          {
            "--accent": study.accent,
            rotateX: prefersReducedMotion ? 0 : rotateX,
            rotateY: prefersReducedMotion ? 0 : rotateY,
            scale,
            boxShadow: prefersReducedMotion ? undefined : boxShadow,
          } as MotionStyle
        }
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onClick={open}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-label={`${study.tag}: ${study.title} — ${study.cta}`}
        layoutId={`case-card-${study.id}`}
      >
        {/* Layer 1: ambient backdrop */}
        <motion.div
          className={`${styles.layer} ${styles.backdrop}`}
          style={
            prefersReducedMotion ? undefined : { x: backdropX, y: backdropY }
          }
        />

        {/* Layer 2: video / poster */}
        <motion.div
          className={`${styles.layer} ${styles.media}`}
          style={prefersReducedMotion ? undefined : { x: mediaX, y: mediaY }}
        >
          {study.media.mp4 || study.media.webm ? (
            <video
              ref={videoRef}
              muted
              loop
              playsInline
              preload="metadata"
              poster={study.media.poster}
              aria-hidden="true"
            >
              {study.media.webm && (
                <source src={study.media.webm} type="video/webm" />
              )}
              {study.media.mp4 && (
                <source src={study.media.mp4} type="video/mp4" />
              )}
            </video>
          ) : (
            <img src={study.media.poster} alt="" aria-hidden="true" />
          )}
        </motion.div>

        {/* Layer 3: vignette + grain */}
        <div className={`${styles.layer} ${styles.vignette}`} />
        <div className={`${styles.layer} ${styles.grain}`} />

        {/* Layer 4: cursor-tracked glare */}
        <motion.div
          className={`${styles.layer} ${styles.glare}`}
          style={
            prefersReducedMotion
              ? undefined
              : ({ "--mx": glareX, "--my": glareY } as MotionStyle)
          }
        />

        {/* Layer 5: content overlay */}
        <motion.div
          className={`${styles.layer} ${styles.content}`}
          style={
            prefersReducedMotion ? undefined : { x: contentX, y: contentY }
          }
        >
          <span className={styles.tag}>{study.tag}</span>
          <h3 className={styles.title}>{study.title}</h3>
          <p className={styles.name}>{study.name}</p>
          <span className={styles.cta}>
            {study.cta}
            <span className={styles.ctaArrow} aria-hidden="true">
              →
            </span>
          </span>
        </motion.div>

        {/* Layer 6: edge highlight */}
        <div className={`${styles.layer} ${styles.border}`} />
      </motion.div>
    </div>
  );
}
