import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Projetos } from "@/components/Projetos";
import { Processo } from "@/components/Processo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pher Mobile — Seu escritório como você sempre sonhou" },
      {
        name: "description",
        content:
          "Projetos personalizados de escritórios corporativos: do conceito à entrega, com mobiliário, obra, iluminação e climatização.",
      },
      { property: "og:title", content: "Pher Mobile — Seu escritório como você sempre sonhou" },
      {
        property: "og:description",
        content:
          "Projetos personalizados de escritórios corporativos: do conceito à entrega, com mobiliário, obra, iluminação e climatização.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background/80 text-foreground">
      <Nav />
      <main>
        <Hero />
        <Projetos />
        <Processo />
        {/* Sections to follow on confirmation. */}
      </main>
    </div>
  );
}
