import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Contato } from "@/components/Contato";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Entre em Contato — Pher Mobile" },
      {
        name: "description",
        content: "Entre em contato conosco e receba uma proposta personalizada para seu projeto.",
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Contato />
      </main>
    </div>
  );
}
