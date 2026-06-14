"use client";

import { AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { CaseFileRegion } from "@/lib/case-file-types";
import { CaseFileLightbox } from "./CaseFileLightbox";
import styles from "./CaseFileViewer.module.css";

interface CaseFileViewerProps {
  image: string;
  alt: string;
  aspectRatio: string;
  regions: CaseFileRegion[];
}

export function CaseFileViewer({ image, alt, aspectRatio, regions }: CaseFileViewerProps) {
  const [active, setActive] = useState<CaseFileRegion | null>(null);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (closeTimeout.current) clearTimeout(closeTimeout.current);
    };
  }, []);

  function cancelClose() {
    if (closeTimeout.current) {
      clearTimeout(closeTimeout.current);
      closeTimeout.current = null;
    }
  }

  function scheduleClose() {
    cancelClose();
    closeTimeout.current = setTimeout(() => setActive(null), 150);
  }

  return (
    <div className={styles.frame} style={{ aspectRatio }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt={alt} />

      {regions.map((region) => (
        <button
          key={region.id}
          className={styles.hotspot}
          style={{
            left: `${region.rect.x}%`,
            top: `${region.rect.y}%`,
            width: `${region.rect.width}%`,
            height: `${region.rect.height}%`,
          }}
          onClick={() => {
            cancelClose();
            setActive(region);
          }}
          onMouseLeave={scheduleClose}
          aria-label={`View ${region.label}`}
        >
          <span className={styles.hotspotLabel}>{region.label}</span>
        </button>
      ))}

      <AnimatePresence>
        {active && (
          <CaseFileLightbox
            region={active}
            onClose={() => setActive(null)}
            onPointerEnter={cancelClose}
            onPointerLeave={scheduleClose}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
