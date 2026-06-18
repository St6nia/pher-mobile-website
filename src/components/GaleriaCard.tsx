import { type Project } from "@/lib/projects";

type GaleriaCardProps = {
  project: Project;
  onClick: () => void;
};

export function GaleriaCard({ project, onClick }: GaleriaCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative overflow-hidden rounded-lg bg-brand-charcoal aspect-square w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
    >
      <img
        src={project.img}
        alt={project.title}
        width={1280}
        height={1600}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/80 via-brand-ink/20 to-transparent opacity-90" />

      <span className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-brand-ink/60 backdrop-blur-sm text-brand-bone text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.18em] px-2.5 py-1 sm:px-3 sm:py-1.5 inline-block">
        {project.category}
      </span>

      <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 lg:p-5">
        <div className="flex items-end justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-display text-base sm:text-lg lg:text-xl font-semibold tracking-tight text-brand-bone truncate">
              {project.title}
            </h3>
            <p className="mt-1 text-[10px] sm:text-xs text-brand-bone/70 truncate">
              {project.client} · {project.location}
            </p>
          </div>
        </div>
      </div>
    </button>
  );
}
