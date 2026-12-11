import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Careers at Cascade Dynamics",
  },
  description:
    "Explore careers at Cascade Dynamics and open roles in computational plasma physics and laser-matter interaction engineering for advanced ion source technology.",
};

export default function CareersPage() {
  return (
    <main className="relative min-h-screen overflow-hidden text-slate-100">
      <div className="absolute inset-0">
        <img
          src="/img/IMG_2980.JPG"
          alt="Careers background"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-950/70" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 py-20 sm:px-10">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
          Careers
        </p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight text-white">
          Build what comes next.
        </h1>
        <div className="mt-8 max-w-3xl space-y-5 text-lg leading-8 text-slate-300">
          <p>
            Cascade Dynamics is developing physics hardware to advance
            single-event-effects testing for space electronics. We focus on
            producing higher-charge-state, higher-energy ions to improve the
            effectiveness of existing test facilities and expand what
            lower-energy cyclotrons can do.
          </p>
          <p>
            Our work brings together light, matter, plasma, and charged-particle
            beams. Explore our current openings below, and get in touch if your
            experience could help us bring this technology to market.
          </p>
        </div>

        <section className="mt-10 max-w-3xl" aria-labelledby="career-interests">
          <h2
            id="career-interests"
            className="text-xl font-semibold text-white"
          >
            We welcome your interest
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            We are accepting resumes from Ph.D. holders and candidates with
            expertise in areas including:
          </p>
          <ul className="mt-4 flex flex-wrap gap-2 text-sm text-cyan-100">
            {[
              "Lasers",
              "Nanoparticles",
              "Ion sources",
              "Cyclotrons",
              "Computational plasma physics",
              "Mechanical engineering",
              "Electrical engineering",
            ].map((area) => (
              <li
                key={area}
                className="rounded-full border border-cyan-300/25 bg-slate-950/40 px-3 py-1.5"
              >
                {area}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            As a deep-tech startup bringing a high-performance ion source to
            market, we value curious, collaborative people excited to turn
            ambitious science and engineering into practical technology. If
            you are interested, share your information through our{" "}
            <a
              href="https://www.linkedin.com/company/cascadedynamics"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-cyan-300 underline decoration-cyan-300/50 underline-offset-4 transition hover:text-white"
            >
              Cascade Dynamics LinkedIn company page
            </a>
            .
          </p>
        </section>

        <section className="mt-14 border-t border-white/15" aria-labelledby="open-positions">
          <h2 id="open-positions" className="py-5 text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">
            Open positions
          </h2>
          <ul className="border-t border-white/10">
            <li className="border-b border-white/10">
              <a
                href="/jobs/CD-CPP.pdf"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-6 py-6 transition hover:text-cyan-300"
              >
                <span className="text-xl font-medium text-white group-hover:text-cyan-300">
                  Computational Plasma Physicist - Ph.D
                </span>
                <span className="shrink-0 text-sm text-slate-400 group-hover:text-cyan-300">
                  View position <span aria-hidden="true">↗</span>
                </span>
              </a>
            </li>
            <li className="border-b border-white/10">
              <a
                href="/jobs/CD-LNO.pdf"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-6 py-6 transition hover:text-cyan-300"
              >
                <span className="text-xl font-medium text-white group-hover:text-cyan-300">
                  Laser-Matter Interaction &amp; Optics Engineer - Ph.D
                </span>
                <span className="shrink-0 text-sm text-slate-400 group-hover:text-cyan-300">
                  View position <span aria-hidden="true">↗</span>
                </span>
              </a>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}