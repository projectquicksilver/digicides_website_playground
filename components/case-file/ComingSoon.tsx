import Link from "next/link";

interface ComingSoonProps {
  caseFileNumber: string;
  title: string;
}

export function ComingSoon({ caseFileNumber, title }: ComingSoonProps) {
  return (
    <section className="mx-auto flex min-h-screen w-full max-w-7xl flex-col items-center justify-center px-6 py-24 text-center">
      <span className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-400">
        Case Study — Case File #{caseFileNumber}
      </span>
      <h1 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight text-neutral-100">
        {title}
      </h1>
      <p className="mt-5 text-sm md:text-base text-neutral-500">
        This case file is being declassified. Check back soon.
      </p>
      <Link
        href="/"
        className="mt-10 text-xs font-semibold uppercase tracking-[0.22em] text-amber-400 hover:text-amber-300"
      >
        ← Back to the Proof Room
      </Link>
    </section>
  );
}
