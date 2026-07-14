import escritorio from "@/assets/project-office.jpg";
import salaIndividual from "@/assets/project-escritorio.png";
import coffee from "@/assets/project-coffee.jpg";
import meeting from "@/assets/project-meeting.jpeg";
import cafeteria from "@/assets/project-cafeteria.jpg";

export type Project = {
  img: string;
  title: string;
  location: string;
  year: string;
  category: string;
};

// TODO: replace with real content
export const projects: Project[] = [
  {
    img: escritorio,
    title: "Escritório Operacional",
    location: "São Paulo, SP",
    year: "2026",
    category: "Corporativo",
  },
  {
    img: coffee,
    title: "Briefing Café",
    location: "Mogi das Cruzes, SP",
    year: "2026",
    category: "Briefing",
  },
  {
    img: salaIndividual,
    title: "Escritório Individual",
    location: "Guarulhos, SP",
    year: "2026",
    category: "Corporativo",
  },
  {
    img: meeting,
    title: "Sala de Reunião",
    location: "Campinas, SP",
    year: "2026",
    category: "Corporativo",
  },
  {
    img: cafeteria,
    title: "Copa e Cafeteria",
    location: "Suzano, SP",
    year: "2026",
    category: "Copa e Cafeteria",
  },
];
