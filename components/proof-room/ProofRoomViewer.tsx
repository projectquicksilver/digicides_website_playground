import Link from "next/link";
import { proofRoomImage, proofRoomRegions } from "@/lib/proof-room-regions";
import styles from "./ProofRoomViewer.module.css";

function BulbIcon({ className, region }: { className: string; region: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      data-region={region}
      aria-hidden="true"
    >
      <circle cx="12" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.12" />
      <path d="M9.5 19h5M10 21.5h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 9l0 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function ProofRoomViewer() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.frame}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={proofRoomImage} alt="The Proof Room — case file archive" />

        {proofRoomRegions.map((region) => (
          <Link
            key={region.id}
            href={region.href}
            data-region={region.id}
            className={styles.hotspot}
            style={{
              left: `${region.rect.x}%`,
              top: `${region.rect.y}%`,
              width: `${region.rect.width}%`,
              height: `${region.rect.height}%`,
            }}
            aria-label={`Open ${region.label} case file`}
          >
            <span className={styles.beam} aria-hidden="true" />
            <span className={styles.litFolder} aria-hidden="true" />
          </Link>
        ))}

        {proofRoomRegions.map((region) => (
          <div
            key={region.id}
            className={styles.bulbGroup}
            style={{
              left: `${region.rect.x + region.rect.width / 2}%`,
              top: `${region.rect.y}%`,
            }}
          >
            <BulbIcon className={styles.bulbIcon} region={region.id} />
            <span className={styles.wire} data-region={region.id} aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}
