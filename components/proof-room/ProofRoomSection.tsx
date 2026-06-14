import { ProofRoomViewer } from "./ProofRoomViewer";

const stats = [
  { value: "140+", label: "Brands Engaged" },
  { value: "12,000+", label: "Retailers Activated" },
  { value: "Millions", label: "of Rural Interactions" },
  { value: "Real Impact.", label: "Real outcomes. Real growth." },
];

export function ProofRoomSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-16 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,360px)_1fr] gap-10 lg:gap-14 items-center">
        <div>
          <h1 className="text-5xl md:text-7xl font-bold uppercase leading-[1.05] tracking-tight text-neutral-100">
            The
            <br />
            Proof
            <br />
            Room
            <span className="text-amber-400">.</span>
          </h1>

          <div className="mt-6 h-px w-16 bg-amber-400/60" />

          <p className="mt-6 text-sm md:text-base leading-relaxed text-neutral-400">
            Every market leaves clues.
            <br />
            Every brand leaves footprints.
            <br />
            <span className="text-amber-400">We follow both.</span>
          </p>

          <div className="mt-12 text-xs uppercase tracking-[0.22em] text-neutral-500">
            Click on the case files you want to explore
          </div>
        </div>

        <ProofRoomViewer />
      </div>

      <div className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/5">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-[#0a0a0c] px-6 py-6">
            <div className="text-lg md:text-xl font-semibold text-amber-400">
              {stat.value}
            </div>
            <div className="mt-1 text-xs uppercase tracking-[0.18em] text-neutral-500">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
