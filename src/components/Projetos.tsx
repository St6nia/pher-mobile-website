import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { projects } from "@/lib/projects";

export function Projetos() {
  return (
    <section
      id="projetos"
      className="bg-brand-ink text-brand-bone py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between mb-14 sm:mb-20"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-cyan mb-4">
              Projetos · Galeria
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-tight">
              Ambientes que traduzem <span className="italic font-light">a identidade</span> de cada
              espaço.
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-brand-bone/50">
            <span>Arraste</span>
            <span className="h-px w-10 bg-brand-bone/30" />
            <span>{projects.length.toString().padStart(2, "0")} projetos</span>
          </div>
        </motion.div>
      </div>

      {/* Horizontal gallery scroller */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <div
          className="flex gap-6 sm:gap-8 overflow-x-auto snap-x snap-mandatory pb-6 px-6 lg:px-10 scrollbar-none"
          style={{ scrollbarWidth: "none" }}
        >
          {projects.map((p, i) => (
            <article
              key={`${p.title}-${i}`}
              className="group snap-start shrink-0 w-[78vw] sm:w-[58vw] lg:w-[42vw] xl:w-[36vw] max-w-[640px]"
            >
              <a href="#" className="block">
                <div className="relative overflow-hidden bg-brand-charcoal aspect-[4/5]">
                  <img
                    src={p.img}
                    alt={p.title}
                    width={1280}
                    height={1600}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/70 via-transparent to-transparent opacity-90" />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="bg-brand-ink/60 backdrop-blur-sm text-brand-bone text-[10px] font-medium uppercase tracking-[0.18em] px-3 py-1.5">
                      {p.category}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-brand-bone">
                          {p.title}
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-sm text-brand-bone/70">
                          {p.client} · {p.location}
                        </p>
                      </div>
                      <span className="text-xs font-mono text-brand-bone/60 shrink-0">
                        {p.year}
                      </span>
                    </div>
                  </div>
                </div>
              </a>
            </article>
          ))}
          {/* trailing spacer */}
          <div className="shrink-0 w-2 sm:w-6" aria-hidden />
        </div>
      </motion.div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10 mt-12 flex items-center justify-between">
        <p className="text-sm text-brand-bone/50 max-w-md">
          Cada projeto é único — concebido para refletir a cultura, a operação e a estética do
          cliente.
        </p>
        <Link
          to="/contato"
          className="text-sm font-medium uppercase tracking-[0.15em] text-brand-bone hover:text-brand-cyan transition-colors border-b border-brand-bone/30 hover:border-brand-cyan pb-1"
        >
          Ver portfólio →
        </Link>
      </div>
    </section>
  );
}
