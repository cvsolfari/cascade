import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Radiation Effects Resources",
  description:
    "Radiation effects resources and further reading on electronics, space environments, accelerators, and radiation-hardened circuit design.",
};

const resources = [
  {
    title: "Radiation-Tolerant Delta-Sigma Time-to-Digital Converters",
    detail: "Analog Circuits and Signal Processing",
    authors: "Y. Cao, P. Leroux, and M. Steyaert",
    href: "https://doi.org/10.1007/978-3-319-11842-0",
  },
  {
    title: "Radiation Hardened CMOS Integrated Circuits for Time-Based Signal Processing",
    detail: "",
    authors: "J. Prinzie, M. Steyaert, and P. Leroux",
    href:
      "https://scholar.google.com/scholar?q=%22Radiation+Hardened+CMOS+Integrated+Circuits+for+Time-Based+Signal+Processing%22",
  },
  {
    title:
      "Single Event Effects, from Space to Accelerator Environments. Analysis, Prediction and Hardening by Design",
    detail: "",
    authors:
      "Ygor Quadros de Aguiar, Frederic Wrobel, Jean-Luc Autran, Ruben Garcia Alia",
    href:
      "https://scholar.google.com/scholar?q=%22Single+Event+Effects%2C+from+Space+to+Accelerator+Environments%22",
  },
  {
    title:
      "Integrated Time-Based Signal Processing Circuits for Harsh Radiation Environments",
    detail: "",
    authors: "A. Karmakar, V. De Smedt, and P. Leroux",
    href:
      "https://scholar.google.com/scholar?q=%22Integrated+Time-Based+Signal+Processing+Circuits+for+Harsh+Radiation+Environments%22",
  },
  {
    title:
      "Radiation-Tolerant Nyquist Analog-to-Digital Converters, Synthesis Lectures on Engineering, Science, and Technology",
    detail: "",
    authors: "Z. Li, L. Berti, and P. Leroux",
    href: "https://doi.org/10.1007/978-3-031-95599-0",
  },
  {
    title:
      "Study of a Phase Locked Loop based Clock and Data Recovery Circuit for 2.5 Gbps data-rate",
    detail: "master's thesis",
    authors: "S. Minaci, J. Prinzie and P. Leroux",
    href:
      "https://scholar.google.com/scholar?q=%22Study+of+a+Phase+Locked+Loop+based+Clock+and+Data+Recovery+Circuit+for+2.5+Gbps%22",
  },
];

export default function RadiationEffectsResourcesPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_38%)]">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
            Radiation Effects
          </p>
          <h1 className="mt-5 max-w-5xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl">
            Radiation Effects Resources
          </h1>
        </div>
      </header>

      <article className="mx-auto max-w-5xl px-6 py-14 sm:px-10 sm:py-16">
        <section aria-labelledby="mooc">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
            MOOC Course
          </p>
          <h2
            id="mooc"
            className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl"
          >
            Radiation Effects on Electronics: from space to accelerators
          </h2>
          <p className="mt-5 max-w-4xl text-lg leading-8 text-slate-300">
            Explore radiation effects on electronic systems across space and accelerator
            environments through this Massive Open Online Course.
          </p>
          <a
            href="https://www.google.com/search?q=%22Radiation+Effects+on+Electronics%3A+from+space+to+accelerators%22+MOOC"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-cyan-400/[0.08] px-5 py-3 font-semibold text-cyan-200 transition hover:border-cyan-200 hover:bg-cyan-300/15 hover:text-cyan-100"
          >
            Learn more about the course
            <span aria-hidden="true">→</span>
          </a>
        </section>

        <section className="mt-14" aria-labelledby="further-reading">
          <h2
            id="further-reading"
            className="border-b border-white/10 pb-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl"
          >
            Resources/further reading
          </h2>
          <p className="mt-7 text-lg leading-8 text-slate-300">
            If you are interested in learning more on Radiation Effects on Electronics after
            this MOOC, we encourage you to explore these additional resources and further readings.
          </p>

          <ul className="mt-8 space-y-5">
            {resources.map((resource) => (
              <li key={resource.title}>
                <a
                  href={resource.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-2xl border border-white/10 bg-white/[0.035] px-5 py-5 transition hover:border-cyan-400/40 hover:bg-cyan-400/[0.07]"
                >
                  <span className="text-lg font-semibold leading-8 text-cyan-300">
                    {resource.title}
                  </span>
                  {resource.detail ? (
                    <span className="text-lg text-cyan-300"> | {resource.detail}</span>
                  ) : null}
                  <span className="block text-base italic leading-7 text-slate-300">
                    {resource.authors}
                  </span>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition group-hover:text-cyan-200">
                    Learn more
                    <span aria-hidden="true">→</span>
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a
                href="https://www.google.com/search?q=%22RADECS%22+%22NSREC%22+%22Short+Courses%22"
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl border border-white/10 bg-white/[0.035] px-5 py-5 transition hover:border-cyan-400/40 hover:bg-cyan-400/[0.07]"
              >
                <span className="text-lg italic leading-8 text-cyan-300">
                  RADECS and NSREC Short Courses - Conference list
                </span>
                <span className="mt-3 flex items-center gap-2 text-sm font-semibold text-cyan-300 transition group-hover:text-cyan-200">
                  Learn more
                  <span aria-hidden="true">→</span>
                </span>
              </a>
            </li>
          </ul>
        </section>
      </article>
    </main>
  );
}
