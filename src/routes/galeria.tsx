import { useState, useCallback } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

import { Nav } from "@/components/Nav";
import { GaleriaCard } from "@/components/GaleriaCard";
import { projects } from "@/lib/projects";

import {
  Dialog,
  DialogContent,
  DialogClose,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/galeria")({
  head: () => ({
    meta: [
      { title: "Galeria — Pher Mobile" },
      {
        name: "description",
        content:
          "Conheça os projetos corporativos realizados pela Pher Mobile: escritórios, recepções, salas de reunião e muito mais.",
      },
      { property: "og:title", content: "Galeria — Pher Mobile" },
      {
        property: "og:description",
        content:
          "Projetos corporativos realizados pela Pher Mobile — do conceito à entrega.",
      },
    ],
  }),
  component: Galeria,
});

const ease = [0.22, 1, 0.36, 1] as const;

function Galeria() {
  const [selected, setSelected] = useState<number | null>(null);

  const open = useCallback((index: number) => setSelected(index), []);
  const close = useCallback(() => setSelected(null), []);

  const goTo = useCallback(
    (index: number) => setSelected((index + projects.length) % projects.length),
    [],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (selected === null) return;
      if (e.key === "ArrowLeft") goTo(selected - 1);
      if (e.key === "ArrowRight") goTo(selected + 1);
    },
    [selected, goTo],
  );

  return (
    <div className="min-h-screen bg-background/70 text-foreground">
      <Nav />

      <main>
        {/* Page header */}
        <section className="pt-40 pb-16 sm:pt-48 sm:pb-20 lg:pt-56 lg:pb-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
            >
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-cyan mb-4">
                Galeria
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-tight max-w-3xl">
                Projetos que falam por si.
              </h1>
              <p className="mt-6 max-w-xl font-sans text-base sm:text-lg leading-relaxed text-brand-haze">
                Cada ambiente reflete o cuidado com detalhes, a escolha de
                materiais e a busca por soluções que fazem diferença no dia a
                dia de quem usa o espaço.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Grid */}
        <section className="pb-24 sm:pb-32 lg:pb-40">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.1, ease }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8"
            >
              {projects.map((project, i) => (
                <GaleriaCard
                  key={`${project.title}-${i}`}
                  project={project}
                  onClick={() => open(i)}
                />
              ))}
            </motion.div>
          </div>
        </section>
      </main>

      {/* Lightbox */}
      <Dialog open={selected !== null} onOpenChange={close}>
        <DialogContent
          className="max-w-[100vw] max-h-[100vh] w-screen h-screen p-0 border-0 bg-black/95 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 sm:rounded-none"
          onKeyDown={handleKeyDown}
          aria-describedby={undefined}
        >
          <DialogTitle className="sr-only">
            {selected !== null ? projects[selected].title : "Projeto"}
          </DialogTitle>
          <DialogDescription className="sr-only">
            {selected !== null
              ? `${projects[selected].client} · ${projects[selected].location}`
              : "Visualização do projeto"}
          </DialogDescription>

          {selected !== null && (
            <div className="relative flex h-full w-full flex-col">
              {/* Image area */}
              <div className="flex flex-1 items-center justify-center p-4 sm:p-8 lg:p-12">
                <motion.img
                  key={selected}
                  src={projects[selected].img}
                  alt={projects[selected].title}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease }}
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              {/* Bottom bar */}
              <div className="flex items-center justify-between px-4 sm:px-8 pb-4 sm:pb-6 pt-2">
                <div className="flex-1 min-w-0">
                  <h2 className="font-display text-base sm:text-lg font-semibold text-brand-bone truncate">
                    {projects[selected].title}
                  </h2>
                  <p className="text-xs sm:text-sm text-brand-bone/60 truncate">
                    {projects[selected].client} · {projects[selected].location}{" "}
                    · {projects[selected].year}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0 ml-4">
                  <button
                    type="button"
                    onClick={() => goTo(selected - 1)}
                    aria-label="Projeto anterior"
                    className="flex items-center justify-center h-9 w-9 rounded-full border border-brand-bone/20 text-brand-bone transition-all hover:border-brand-cyan hover:text-brand-cyan hover:bg-brand-cyan/10"
                  >
                    <ChevronLeft size={18} strokeWidth={2} />
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo(selected + 1)}
                    aria-label="Próximo projeto"
                    className="flex items-center justify-center h-9 w-9 rounded-full border border-brand-bone/20 text-brand-bone transition-all hover:border-brand-cyan hover:text-brand-cyan hover:bg-brand-cyan/10"
                  >
                    <ChevronRight size={18} strokeWidth={2} />
                  </button>
                  <span className="text-xs sm:text-sm uppercase tracking-[0.18em] text-brand-bone/50 whitespace-nowrap ml-1">
                    {String(selected + 1).padStart(2, "0")}/
                    {String(projects.length).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </div>
          )}

          <DialogClose className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center justify-center h-9 w-9 rounded-full border border-brand-bone/20 text-brand-bone transition-all hover:border-brand-cyan hover:text-brand-cyan hover:bg-brand-cyan/10">
            <X size={18} strokeWidth={2} />
            <span className="sr-only">Fechar</span>
          </DialogClose>
        </DialogContent>
      </Dialog>
    </div>
  );
}
