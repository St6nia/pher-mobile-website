import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ProjectCard } from "./ProjectCard";

const ease = [0.22, 1, 0.36, 1] as const;

export function Projetos() {
  return (
    <section
      id="projetos"
      className="bg-brand-ink/80 text-brand-bone py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left column — text */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-cyan mb-4">
              Projetos · Galeria
            </p>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-tight">
              Ambientes que traduzem{" "}
              <span className="italic font-light">a identidade</span> de cada
              espaço.
            </h2>

            <p className="mt-8 max-w-lg font-sans text-base sm:text-lg leading-relaxed text-brand-haze">
              Desenvolvemos projetos personalizados, acompanhando cada etapa,
              desde a ideia inicial até a execução e entrega. Garantindo mais
              segurança, organização e um resultado alinhado ao que foi
              planejado. Cada etapa é desenvolvida com atenção aos detalhes,
              buscando soluções inteligentes, materiais de qualidade e um
              acabamento que faça diferença no ambiente.
            </p>

            <div className="mt-10">
              <Link
                to="/contato"
                className="text-sm font-medium uppercase tracking-[0.15em] text-brand-bone hover:text-brand-cyan transition-colors border-b border-brand-bone/30 hover:border-brand-cyan pb-1"
              >
                Ver portfólio →
              </Link>
            </div>
          </div>

          {/* Right column — card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15, ease }}
            className="lg:col-span-6"
          >
            <ProjectCard />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
