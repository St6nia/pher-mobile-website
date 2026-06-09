import { motion } from "framer-motion";
import { ProjectCard } from "./ProjectCard";

const ease = [0.22, 1, 0.36, 1] as const;

export function ProjectsCarousel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease }}
      className="w-full"
    >
      <ProjectCard />
    </motion.div>
  );
}
