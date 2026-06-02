import escritorio from "@/assets/project-office.jpg";
import salaIndividual from "@/assets/project-escritorio.png";
import coffee from "@/assets/project-coffee.jpg";
import meeting from "@/assets/project-meeting.jpeg";
import cafeteria from "@/assets/project-cafeteria.jpg";

export type Project = {
  img: string;
  title: string;
  client: string;
  location: string;
  year: string;
  category: string;
};

// TODO: replace with real content
export const projects: Project[] = [
  {
    img: escritorio,
    title: "Sala Teste",
    client: "Cliente Teste",
    location: "São Paulo, SP",
    year: "2026",
    category: "Corporativo",
  },
  {
    img: coffee,
    title: "Sala Teste",
    client: "Cliente Teste",
    location: "São Paulo, SP",
    year: "2026",
    category: "Corporativo",
  },
  {
    img: salaIndividual,
    title: "Sala Teste",
    client: "Cliente Teste",
    location: "São Paulo, SP",
    year: "2026",
    category: "Corporativo",
  },
  {
    img: meeting,
    title: "Sala Teste",
    client: "Cliente Teste",
    location: "São Paulo, SP",
    year: "2026",
    category: "Corporativo",
  },
  {
    img: cafeteria,
    title: "Sala Teste",
    client: "Cliente Teste",
    location: "São Paulo, SP",
    year: "2026",
    category: "Corporativo",
  },
];
