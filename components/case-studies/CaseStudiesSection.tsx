"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup } from "framer-motion";
import { caseStudies } from "@/lib/case-studies";
import { CaseStudyCard } from "./CaseStudyCard";
import { CaseStudyDetail } from "./CaseStudyDetail";

export function CaseStudiesSection() {
  const [openId, setOpenId] = useState<string | null>(null);
  const openStudy = caseStudies.find((s) => s.id === openId) ?? null;

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-24 md:py-32">
      <div className="mb-12 md:mb-16">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-500">
          Selected Work
        </span>
        <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight text-neutral-100">
          Case Studies
        </h2>
      </div>

      <LayoutGroup>
        <div className="flex flex-col gap-8 md:gap-10">
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.id} study={study} onOpen={setOpenId} />
          ))}
        </div>

        <AnimatePresence>
          {openStudy && (
            <CaseStudyDetail
              study={openStudy}
              onClose={() => setOpenId(null)}
            />
          )}
        </AnimatePresence>
      </LayoutGroup>
    </section>
  );
}
