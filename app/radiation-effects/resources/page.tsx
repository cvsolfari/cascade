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
  },
  {
    title: "Radiation Hardened CMOS Integrated Circuits for Time-Based Signal Processing",
    detail: "",
    authors: "J. Prinzie, M. Steyaert, and P. Leroux",
  },
  {
    title:
      "Single Event Effects, from Space to Accelerator Environments. Analysis, Prediction and Hardening by Design",
    detail: "",
    authors:
      "Ygor Quadros de Aguiar, Frederic Wrobel, Jean-Luc Autran, Ruben Garcia Alia",
  },
  {
    title:
      "Integrated Time-Based Signal Processing Circuits for Harsh Radiation Environments",
    detail: "",
    authors: "A. Karmakar, V. De Smedt, and P. Leroux",
  },
  {
    title:
      "Radiation-Tolerant Nyquist Analog-to-Digital Converters, Synthesis Lectures on Engineering, Science, and Technology",
    detail: "",
    authors: "Z. Li, L. Berti, and P. Leroux",
  },
  {
    title:
      "Study of a Phase Locked Loop based Clock and Data Recovery Circuit for 2.5 Gbps data-rate",
    detail: "master's thesis",
    authors: "S. Minaci, J. Prinzie and P. Leroux",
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
              <li
                key={resource.title}
                className="border-l-2 border-cyan-400/40 pl-5 text-lg leading-8 text-slate-300"
              >
                <span className="text-cyan-300">{resource.title}</span>
                {resource.detail ? (
                  <span className="text-cyan-300"> | {resource.detail}</span>
                ) : null}
                <span className="italic text-slate-300"> | {resource.authors}</span>
              </li>
            ))}
            <li className="border-l-2 border-cyan-400/40 pl-5 text-lg leading-8">
              <span className="italic text-cyan-300">
                RADECS and NSREC Short Courses - Conference list
              </span>
            </li>
          </ul>
        </section>
      </article>
    </main>
  );
}
