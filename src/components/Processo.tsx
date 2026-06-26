import { motion } from "framer-motion";
import { MessageCircle, Ruler, Hammer, KeyRound } from "lucide-react";
import { Link } from "@tanstack/react-router";

// TODO: replace with real content
const steps = [
  {
    n: "01",
    icon: MessageCircle,
    title: "Briefing",
    desc: "Conversamos sobre seu espaço, sua marca e os objetivos do projeto. Entendemos como sua equipe trabalha.",
    duration: "1 semana",
  },
  {
    n: "02",
    icon: Ruler,
    title: "Projeto & 3D",
    desc: "Desenvolvemos o layout, especificamos materiais e entregamos imagens 3D fotorrealistas para aprovação.",
    duration: "2–4 semanas",
  },
  {
    n: "03",
    icon: Hammer,
    title: "Execução",
    desc: "Coordenamos obra, mobiliário, iluminação e climatização. Você acompanha cada etapa com transparência total.",
    duration: "6–12 semanas",
  },
  {
    n: "04",
    icon: KeyRound,
    title: "Entrega",
    desc: "Entregamos o escritório pronto para uso, com vistoria, ajustes finos e suporte pós-entrega.",
    duration: "Entrega final",
  },
];

export function Processo() {
  return (
    <section
      id="processo"
      className="bg-brand-ink/80 text-brand-bone py-24 sm:py-32 lg:py-40 border-t border-brand-bone/10"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16 sm:mb-24"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-cyan mb-4">
              Processo
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-tight">
              Do primeiro contato <span className="italic font-light">à entrega das chaves.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-4">
            <p className="text-base sm:text-lg text-brand-bone/70 leading-relaxed">
              Um método refinado em mais de 15 anos para transformar seu projeto em realidade — com
              previsibilidade de prazo, orçamento e qualidade.
            </p>
          </div>
        </motion.div>

        <ol className="relative">
          {/* Vertical connector line — desktop */}
          <div
            aria-hidden
            className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-brand-bone/10 -translate-x-1/2"
          />

          {steps.map((step, i) => {
            const Icon = step.icon;
            const isEven = i % 2 === 0;
            return (
              <motion.li
                key={step.n}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 py-10 lg:py-14 border-t border-brand-bone/10 last:border-b"
              >
                {/* Step number */}
                <div
                  className={`lg:col-span-3 ${isEven ? "lg:order-1" : "lg:order-3 lg:text-right"}`}
                >
                  <span className="font-display text-5xl sm:text-6xl lg:text-7xl font-light text-brand-bone/20 tracking-tight">
                    {step.n}
                  </span>
                </div>

                {/* Icon node — center on desktop */}
                <div className="hidden lg:flex lg:col-span-6 lg:order-2 items-center justify-center relative">
                  <div className="relative z-10 bg-brand-ink/80 border border-brand-bone/20 p-4 backdrop-blur-sm">
                    <Icon size={22} className="text-brand-cyan" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`lg:col-span-3 ${
                    isEven ? "lg:order-3" : "lg:order-1 lg:text-right"
                  } flex flex-col gap-3`}
                >
                  <div className="flex items-center gap-3 lg:hidden">
                    <Icon size={20} className="text-brand-cyan" strokeWidth={1.5} />
                    <span className="text-xs uppercase tracking-[0.18em] text-brand-bone/50">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-brand-bone/65 leading-relaxed">
                    {step.desc}
                  </p>
                  <span className="hidden lg:inline text-xs uppercase tracking-[0.18em] text-brand-bone/40 mt-1">
                    {step.duration}
                  </span>
                </div>
              </motion.li>
            );
          })}
        </ol>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 sm:mt-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-10 border-t border-brand-bone/10"
        >
          <p className="text-base sm:text-lg text-brand-bone/80 max-w-xl">
            Pronto para iniciar?{" "}
            <span className="text-brand-bone">
              Receba uma proposta personalizada em até 48 horas.
            </span>
          </p>
          <Link
            to="/contato"
            className="inline-flex items-center gap-3 bg-brand-cyan text-brand-ink px-6 py-3.5 text-sm font-medium tracking-wide hover:bg-brand-cyan/90 transition-colors rounded-[4px] shrink-0"
          >
            Solicitar orçamento
            <span aria-hidden>→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
