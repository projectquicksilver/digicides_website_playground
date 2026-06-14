import Link from "next/link";
import { CaseFileViewer } from "@/components/case-file/CaseFileViewer";
import { autoFileImage, autoRegions } from "@/lib/auto-regions";

export function AutoCaseSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-24 md:py-32">
      <div className="mb-12 md:mb-16">
        <Link
          href="/"
          className="mb-6 inline-block text-xs font-semibold uppercase tracking-[0.22em] text-amber-400 hover:text-amber-300"
        >
          ← Back to the Proof Room
        </Link>
        <span className="block text-xs font-semibold uppercase tracking-[0.3em] text-neutral-500">
          Selected Work
        </span>
        <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight text-neutral-100">
          Case Studies
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,360px)_1fr] gap-10 lg:gap-14 items-center">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-400">
            Case Study — Case File #031
          </span>
          <h3 className="mt-4 text-2xl md:text-3xl font-semibold tracking-tight text-neutral-100">
            Rural Mechanic Engagement Program
          </h3>
          <p className="mt-2 text-sm text-neutral-500">
            Workshop Activation &amp; Rewards Platform for Castrol
          </p>
          <p className="mt-5 text-sm md:text-base leading-relaxed text-neutral-400">
            A scan-and-win rewards program built for 45,000+ rural mechanic
            workshops — turning everyday product purchases into verified
            engagement, with real-time tracking across regions, campaign
            creatives, and a mobile rewards portal.
          </p>
          <p className="mt-5 text-sm text-neutral-500">
            Hover the file to explore each piece of the campaign.
          </p>
        </div>

        <CaseFileViewer
          image={autoFileImage}
          alt="Case File #031 — auto campaign dashboard"
          aspectRatio="1162 / 891"
          regions={autoRegions}
        />
      </div>
    </section>
  );
}
