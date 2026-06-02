import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "@/lib/projects";

const ease = [0.22, 1, 0.36, 1] as const;

export function ProjectsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const autoplayTimeoutRef = useRef<ReturnType<typeof setTimeout>>();

  // Auto-rotate carousel
  useEffect(() => {
    if (!autoplay) return;

    autoplayTimeoutRef.current = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % projects.length);
    }, 5000); // Change slide every 5 seconds

    return () => {
      if (autoplayTimeoutRef.current) {
        clearTimeout(autoplayTimeoutRef.current);
      }
    };
  }, [autoplay, currentIndex]);

  const handlePrev = () => {
    setAutoplay(false);
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleNext = () => {
    setAutoplay(false);
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const currentProject = projects[currentIndex];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease }}
      className="w-full"
      onMouseEnter={() => setAutoplay(false)}
      onMouseLeave={() => setAutoplay(true)}
    >
      {/* Carousel Container */}
      <div className="relative overflow-hidden rounded-lg bg-brand-charcoal aspect-square h-auto">
        {/* Image */}
        <motion.img
          key={`img-${currentIndex}`}
          src={currentProject.img}
          alt={currentProject.title}
          width={1280}
          height={1600}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6, ease }}
          className="h-full w-full object-cover"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/80 via-brand-ink/20 to-transparent opacity-90" />

        {/* Category Badge */}
        <motion.div
          key={`badge-${currentIndex}`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease }}
          className="absolute top-3 left-3 sm:top-4 sm:left-4"
        >
          <span className="bg-brand-ink/60 backdrop-blur-sm text-brand-bone text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.18em] px-2.5 py-1 sm:px-3 sm:py-1.5 inline-block">
            {currentProject.category}
          </span>
        </motion.div>

        {/* Project Info */}
        <motion.div
          key={`info-${currentIndex}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 lg:p-5"
        >
          <div className="flex items-end justify-between gap-3">
            <div className="flex-1 min-w-0">
              <h3 className="font-display text-base sm:text-lg lg:text-xl font-semibold tracking-tight text-brand-bone truncate">
                {currentProject.title}
              </h3>
              <p className="mt-1 text-[10px] sm:text-xs text-brand-bone/70 truncate">
                {currentProject.client} · {currentProject.location}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Navigation Buttons */}
        <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 flex items-center gap-1.5">
          <button
            onClick={handlePrev}
            aria-label="Previous project"
            className="group flex items-center justify-center h-8 w-8 sm:h-9 sm:w-9 rounded-full border border-brand-bone/20 text-brand-bone transition-all hover:border-brand-cyan hover:text-brand-cyan hover:bg-brand-cyan/10"
          >
            <ChevronLeft size={14} strokeWidth={2} className="sm:hidden" />
            <ChevronLeft size={16} strokeWidth={2} className="hidden sm:block" />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next project"
            className="group flex items-center justify-center h-8 w-8 sm:h-9 sm:w-9 rounded-full border border-brand-bone/20 text-brand-bone transition-all hover:border-brand-cyan hover:text-brand-cyan hover:bg-brand-cyan/10"
          >
            <ChevronRight size={14} strokeWidth={2} className="sm:hidden" />
            <ChevronRight size={16} strokeWidth={2} className="hidden sm:block" />
          </button>
        </div>
      </div>

      {/* Carousel Indicators */}
      <div className="mt-3 sm:mt-4 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {projects.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => {
                setAutoplay(false);
                setCurrentIndex(index);
              }}
              className={`h-1 transition-all rounded-full ${
                index === currentIndex
                  ? "bg-brand-cyan w-4 sm:w-5"
                  : "bg-brand-bone/20 hover:bg-brand-bone/40 w-1"
              }`}
              whileHover={{ scale: 1.2 }}
              aria-label={`Go to project ${index + 1}`}
            />
          ))}
        </div>
        <p className="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-brand-bone/60 whitespace-nowrap ml-2">
          {String(currentIndex + 1).padStart(2, "0")}/{String(projects.length).padStart(2, "0")}
        </p>
      </div>
    </motion.div>
  );
}
