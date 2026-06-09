import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import heroImage from "@/assets/hero-office.jpeg";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  // Gentle parallax: image drifts ~80px over the first viewport of scroll.
  const imageY = useTransform(scrollY, [0, 800], [0, 80]);
  const imageScale = useTransform(scrollY, [0, 800], [1, 1.06]);

  return (
    <section
      ref={ref}
      className="relative isolate min-h-screen w-full overflow-hidden bg-brand-ink"
    >
      {/* Background image with parallax */}
      <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0 -z-10">
        <img
          src={heroImage}
          alt="Escritório corporativo entregue pela Pher Mobile, com mesas comunitárias de madeira e iluminação linear suspensa"
          width={1920}
          height={1080}
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Layered scrims — keep text dominant over photography */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-ink via-brand-ink/85 to-brand-ink/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-ink via-transparent to-brand-ink/60" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-5 pb-20 pt-32 sm:px-8 sm:pb-24 lg:px-12 lg:pb-32 lg:pt-40">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 font-display text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-cyan">
            <span className="h-px w-8 bg-brand-cyan" />
            Pher Mobile · Mobiliário Corporativo
          </span>

          <h1 className="mt-6 font-display text-[2.6rem] font-bold leading-[1.05] text-brand-bone sm:text-6xl lg:text-7xl">
            Seu escritório como{" "}
            <span className="italic font-normal text-foreground/95">você sempre sonhou.</span>
          </h1>

          <p className="mt-6 max-w-xl font-sans text-base font-medium text-brand-haze sm:text-lg">
            Do projeto à realização, seu ambiente começa aqui. Cuidamos da obra, iluminação,
            climatização e mobiliário sob medida — entregando um espaço pronto para receber a sua
            equipe.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link
              to="/contato"
              className="group inline-flex items-center justify-center gap-2 rounded-md bg-brand-cyan px-6 py-3.5 font-display text-sm font-semibold text-brand-bone transition-colors hover:bg-brand-cyan-deep hover:text-foreground"
            >
              Solicitar orçamento
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href="#projetos"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border/60 bg-white/[0.03] px-6 py-3.5 font-display text-sm font-semibold text-foreground transition-colors hover:border-brand-cyan/60 hover:text-brand-cyan"
            >
              Ver projetos entregues
            </a>
          </div>

          {/* Quick credibility row */}
          <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-border/60 pt-6">
            {[
              { value: "+120", label: "Projetos entregues" },
              { value: "15 anos", label: "De experiência" },
              { value: "100%", label: "Sob medida" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-2xl font-bold text-foreground">{stat.value}</dt>
                <dd className="mt-1 text-xs font-medium uppercase tracking-wider text-brand-haze">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
