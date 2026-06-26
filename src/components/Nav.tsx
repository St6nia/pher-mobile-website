import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/55 backdrop-blur-lg border-b border-border/30"
          : "bg-transparent border-b border-transparent",
      ].join(" ")}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        {/* TODO: replace with real logo from /design/assets/logo.* */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="grid h-8 w-8 place-items-center rounded-sm bg-brand-cyan text-brand-ink font-display font-bold">
            P
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-foreground">
            Pher<span className="text-brand-cyan">Mobile</span>
          </span>
        </Link>

        <Link
          to="/contato"
          className="inline-flex items-center rounded-md bg-brand-cyan px-4 py-2.5 text-sm font-semibold text-brand-ink transition-colors hover:bg-brand-cyan-deep hover:text-foreground"
        >
          Solicitar orçamento
        </Link>
      </div>
    </header>
  );
}
