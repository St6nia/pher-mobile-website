/* eslint-disable prettier/prettier */
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  Plus,
  Minus,
  Check,
  Clock,
  AlertCircle,
} from "lucide-react";
import { ProjectsCarousel } from "./ProjectsCarousel";
import useWeb3Forms from "@web3forms/react";

// ---------------------------------------------------------------------------
// Validation schema
// ---------------------------------------------------------------------------

const contatoSchema = z.object({
  name: z.string().min(2, "Informe seu nome"),
  email: z.string().email("E-mail inválido"),
  company: z.string().min(2, "Informe sua empresa"),
  phone: z.string().min(8, "Telefone inválido"),
  projectType: z.string().min(1, "Selecione o tipo de projeto"),
  budget: z.string().min(1, "Selecione uma faixa de orçamento"),
  message: z.string().min(10, "Conte um pouco mais sobre o projeto"),
  order: z.string().optional(),
});

type ContatoFormValues = z.infer<typeof contatoSchema>;

// ---------------------------------------------------------------------------
// Static content
// ---------------------------------------------------------------------------

const projectTypeOptions = [
  { value: "corporativo", label: "Escritório corporativo" },
  { value: "recepcao", label: "Recepção & lobby" },
  { value: "sala-reuniao", label: "Sala de reunião" },
  { value: "open-space", label: "Open space" },
  { value: "coffee-break", label: "Coffee break / área de convívio" },
  { value: "outro", label: "Outro" },
];

const budgetOptions = [
  { value: "0-50k", label: "R$ 0 – R$ 50.000" },
  { value: "50k-150k", label: "R$ 50.000 – R$ 150.000" },
  { value: "150k-300k", label: "R$ 150.000 – R$ 300.000" },
  { value: "300k+", label: "Acima de R$ 300.000" },
];

const channels = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+55 11 94056-7627",
    note: "Resposta em horário comercial",
    href: "https://api.whatsapp.com/send/?phone=5511940567627&text&type=phone_number&app_absent=0",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "comercial@phermobile.com.br",
    note: "Retornamos em até 24h",
    href: "mailto:comercial@phermobile.com.br",
  },
  {
    icon: Phone,
    label: "Telefone",
    value: "+55 11 2571-4400",
    note: "Seg a Sex · 9h às 18h",
    href: "tel:+551125714400",
  },
  {
    icon: MapPin,
    label: "Showroom",
    value: "Itaquaquecetuba – SP",
    note: "Atendimento com agendamento",
    href: "https://maps.app.goo.gl/yNCDhRYPKPtks3HBA",
  },
];

const faqs = [
  {
    q: "Quanto tempo leva um projeto, do briefing à entrega?",
    a: "Em média, projetos corporativos completos levam de 10 a 18 semanas, considerando briefing, projeto executivo, execução de obra, mobiliário sob medida e instalação. Prazos variam conforme a complexidade e o escopo definido em comum acordo no início do projeto.",
  },
  {
    q: "Vocês atendem fora da cidade de São Paulo?",
    a: "Sim. Atendemos clientes em todo o Brasil. Para projetos fora da Grande São Paulo, as visitas técnicas são planejadas em blocos e o acompanhamento remoto é feito por videochamada e relatórios fotográficos semanais.",
  },
  {
    q: "A proposta é realmente gratuita?",
    a: "Sim. Após o briefing inicial, elaboramos uma proposta detalhada sem custo. A cobrança começa apenas com a aprovação e o início efetivo do projeto executivo.",
  },
  {
    q: "É possível contratar apenas o mobiliário ou a obra?",
    a: "Trabalhamos com pacotes integrados — obra, mobiliário, iluminação e climatização — porque é assim que garantimos o resultado. Em casos específicos, avaliamos escopos parciais sob demanda.",
  },
];

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

const ease = [0.22, 1, 0.36, 1] as const;

function FieldShell({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="group relative">
      <label className="mb-2 block text-[11px] font-medium uppercase tracking-[0.18em] text-brand-haze">
        {label}
      </label>
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-brand-bone/15 transition-colors duration-300 group-focus-within:bg-brand-cyan"
      />
      {error ? <span className="mt-2 block text-xs text-brand-cyan/90">{error}</span> : null}
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <li className="border-t border-brand-bone/10 last:border-b">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-brand-cyan"
        aria-expanded={open}
      >
        <span className="font-display text-base font-medium text-brand-bone sm:text-lg">{q}</span>
        <span
          aria-hidden
          className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border border-brand-bone/20 text-brand-bone transition-colors ${
            open ? "border-brand-cyan text-brand-cyan" : ""
          }`}
        >
          {open ? <Minus size={14} strokeWidth={1.5} /> : <Plus size={14} strokeWidth={1.5} />}
        </span>
      </button>
      <motion.div
        initial={false}
        animate={{
          height: open ? "auto" : 0,
          opacity: open ? 1 : 0,
        }}
        transition={{ duration: 0.35, ease }}
        className="overflow-hidden"
      >
        <p className="pb-6 pr-10 text-sm leading-relaxed text-brand-bone/65 sm:text-base">{a}</p>
      </motion.div>
    </li>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export function Contato() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
  } = useForm<ContatoFormValues>({
    resolver: zodResolver(contatoSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      phone: "",
      projectType: "",
      budget: "",
      message: "",
      order: "",
    },
  });

  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "YOUR_ACCESS_KEY_HERE";

  const orderNumber = (() => {
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const rand = Math.random().toString(36).substring(2, 5).toUpperCase();
    return `${date}-${rand}`;
  })();

  useEffect(() => {
    setValue("order", `#${orderNumber}`);
  }, [setValue, orderNumber]);

  const { submit: onSubmit } = useWeb3Forms({
    access_key: accessKey,
    settings: {
      from_name: "Pher Mobile",
      subject: `Orçamento #${orderNumber}`,
    },
    onSuccess: () => {
      setSent(true);
      reset();
    },
    onError: (msg: string) => {
      setError(msg);
    },
  });

  return (
    <>
      {/* ----------------------------------------------------------------- */}
      {/* Hero                                                              */}
      {/* ----------------------------------------------------------------- */}
      <section className="relative isolate overflow-hidden bg-brand-ink/80 pb-24 pt-40 sm:pb-32 sm:pt-48 lg:pb-40 lg:pt-56">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-brand-bone/20 to-transparent" />

        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16"
          >
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-3 font-display text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-cyan">
                <span className="h-px w-8 bg-brand-cyan" />
                Contato · Pher Mobile
              </span>

              <h1 className="mt-6 font-display text-[2.6rem] font-bold leading-[1.05] text-brand-bone sm:text-6xl lg:text-7xl">
                Vamos conversar sobre{" "}
                <span className="italic font-light text-foreground/95">o seu projeto.</span>
              </h1>

              <p className="mt-7 max-w-2xl font-sans text-base font-medium text-brand-haze sm:text-lg">
                Conte-nos o que você imagina. Em até 48 horas úteis você recebe uma proposta
                personalizada — com escopo, prazo estimado e investimento inicial.
              </p>
            </div>

            {/* Carousel */}
            <div className="lg:col-span-6 flex flex-col justify-end">
              <ProjectsCarousel />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ----------------------------------------------------------------- */}
      {/* Form + Channels                                                   */}
      {/* ----------------------------------------------------------------- */}
      <section className="bg-brand-ink/80 pb-24 sm:pb-32 lg:pb-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
            {/* ---- Form ---- */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease }}
              className="lg:col-span-7"
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-brand-cyan">
                Formulário
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl">
                Conte-nos sobre o seu espaço.
              </h2>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease }}
                  className="mt-10 flex flex-col gap-5 border-t border-b border-brand-bone/10 py-12"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-brand-cyan/40 text-brand-cyan">
                    <Check size={20} strokeWidth={1.5} />
                  </span>
                  <h3 className="font-display text-2xl font-semibold tracking-tight">
                    Recebemos o seu pedido.
                  </h3>
                  <p className="max-w-md text-sm leading-relaxed text-brand-bone/65 sm:text-base">
                    Nossa equipe entrará em contato em até 48 horas úteis com uma proposta
                    personalizada. Agradecemos o interesse.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="self-start text-sm font-medium uppercase tracking-[0.18em] text-brand-cyan underline-offset-4 hover:underline"
                  >
                    Enviar outra mensagem
                  </button>
                </motion.div>
              ) : error ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease }}
                  className="mt-10 flex flex-col gap-5 border-t border-b border-brand-cyan/30 bg-brand-cyan/5 py-12 px-6 rounded-md"
                >
                  <div className="flex items-start gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-full border border-brand-cyan/40 text-brand-cyan shrink-0">
                      <AlertCircle size={20} strokeWidth={1.5} />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold tracking-tight">
                        Erro ao enviar mensagem
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-brand-bone/65">{error}</p>
                      <button
                        type="button"
                        onClick={() => setError(null)}
                        className="mt-4 text-sm font-medium uppercase tracking-[0.18em] text-brand-cyan underline-offset-4 hover:underline"
                      >
                        Tentar novamente
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2"
                >
                  <input type="hidden" {...register("order")} />
                  <FieldShell label="Nome" error={errors.name?.message}>
                    <input
                      type="text"
                      autoComplete="name"
                      placeholder="Como podemos te chamar?"
                      {...register("name")}
                      className="block w-full bg-transparent pb-3 pt-1 font-display text-base text-brand-bone placeholder:text-brand-bone/30 focus:outline-none"
                    />
                  </FieldShell>

                  <FieldShell label="Empresa" error={errors.company?.message}>
                    <input
                      type="text"
                      autoComplete="organization"
                      placeholder="Nome da sua empresa"
                      {...register("company")}
                      className="block w-full bg-transparent pb-3 pt-1 font-display text-base text-brand-bone placeholder:text-brand-bone/30 focus:outline-none"
                    />
                  </FieldShell>

                  <FieldShell label="E-mail" error={errors.email?.message}>
                    <input
                      type="email"
                      autoComplete="email"
                      placeholder="seu@empresa.com"
                      {...register("email")}
                      className="block w-full bg-transparent pb-3 pt-1 font-display text-base text-brand-bone placeholder:text-brand-bone/30 focus:outline-none"
                    />
                  </FieldShell>

                  <FieldShell label="Telefone" error={errors.phone?.message}>
                    <input
                      type="tel"
                      autoComplete="tel"
                      placeholder="(11) 9 9999-9999"
                      {...register("phone")}
                      className="block w-full bg-transparent pb-3 pt-1 font-display text-base text-brand-bone placeholder:text-brand-bone/30 focus:outline-none"
                    />
                  </FieldShell>

                  <FieldShell label="Tipo de projeto" error={errors.projectType?.message}>
                    <div className="relative">
                      <select
                        defaultValue=""
                        {...register("projectType")}
                        className="block w-full appearance-none bg-transparent pb-3 pt-1 pr-8 font-display text-base text-brand-bone focus:outline-none"
                      >
                        <option value="" disabled className="bg-brand-ink text-brand-bone/40">
                          Selecione…
                        </option>
                        {projectTypeOptions.map((opt) => (
                          <option key={opt.value} value={opt.value} className="bg-brand-ink">
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <span
                        aria-hidden
                        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-brand-bone/40"
                      >
                        ▾
                      </span>
                    </div>
                  </FieldShell>

                  <FieldShell label="Faixa de orçamento" error={errors.budget?.message}>
                    <div className="relative">
                      <select
                        defaultValue=""
                        {...register("budget")}
                        className="block w-full appearance-none bg-transparent pb-3 pt-1 pr-8 font-display text-base text-brand-bone focus:outline-none"
                      >
                        <option value="" disabled className="bg-brand-ink text-brand-bone/40">
                          Selecione…
                        </option>
                        {budgetOptions.map((opt) => (
                          <option key={opt.value} value={opt.value} className="bg-brand-ink">
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <span
                        aria-hidden
                        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-brand-bone/40"
                      >
                        ▾
                      </span>
                    </div>
                  </FieldShell>

                  <div className="sm:col-span-2">
                    <FieldShell label="Mensagem" error={errors.message?.message}>
                      <textarea
                        rows={4}
                        placeholder="Conte um pouco sobre o espaço, a equipe, o prazo ideal e qualquer referência visual."
                        {...register("message")}
                        className="block w-full resize-none bg-transparent pb-3 pt-1 font-display text-base text-brand-bone placeholder:text-brand-bone/30 focus:outline-none"
                      />
                    </FieldShell>
                  </div>

                  <div className="flex flex-col gap-5 pt-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="flex items-center gap-2 text-xs text-brand-haze">
                      <Clock size={12} strokeWidth={1.5} className="text-brand-cyan" />
                      Respondemos em até 48 horas úteis.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group inline-flex items-center justify-center gap-2 rounded-md bg-brand-cyan px-7 py-3.5 font-display text-sm font-semibold text-brand-ink transition-colors hover:bg-brand-cyan-deep hover:text-foreground disabled:opacity-60"
                    >
                      {isSubmitting ? "Enviando…" : "Enviar mensagem"}
                      <ArrowRight
                        size={16}
                        strokeWidth={2}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </button>
                  </div>
                </form>
              )}
            </motion.div>

            {/* ---- Channels ---- */}
            <motion.aside
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.1, ease }}
              className="lg:col-span-5"
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-brand-cyan">
                Canais diretos
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl">
                Prefere outro canal?
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-brand-bone/65 sm:text-base">
                Estamos disponíveis por onde for mais confortável para você. Escolha o canal de sua
                preferência.
              </p>

              <ul className="mt-10 divide-y divide-brand-bone/10 border-y border-brand-bone/10">
                {channels.map((ch) => {
                  const Icon = ch.icon;
                  return (
                    <li key={ch.label}>
                      <a
                        href={ch.href}
                        target={ch.href.startsWith("http") ? "_blank" : undefined}
                        rel={ch.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="group flex items-center justify-between gap-6 py-6 transition-colors hover:bg-brand-bone/[0.02]"
                      >
                        <div className="flex items-start gap-5">
                          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-brand-bone/15 text-brand-cyan transition-colors group-hover:border-brand-cyan">
                            <Icon size={16} strokeWidth={1.5} />
                          </span>
                          <div>
                            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-brand-haze">
                              {ch.label}
                            </p>
                            <p className="mt-1 font-display text-lg font-medium text-brand-bone">
                              {ch.value}
                            </p>
                            <p className="mt-0.5 text-xs text-brand-bone/50">{ch.note}</p>
                          </div>
                        </div>
                        <ArrowUpRight
                          size={18}
                          strokeWidth={1.5}
                          className="shrink-0 text-brand-bone/40 transition-colors group-hover:text-brand-cyan"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-10 flex items-start gap-3 rounded-md border border-brand-bone/10 bg-brand-charcoal/40 p-5">
                <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-brand-cyan" />
                <p className="text-xs leading-relaxed text-brand-bone/65">
                  Projetos com urgência ou acima de R$ 300k contam com atendimento dedicado do
                  início ao fim — fale diretamente com um dos nossos sócios.
                </p>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------- */}
      {/* FAQ                                                               */}
      {/* ----------------------------------------------------------------- */}
      <section className="bg-brand-ink/80 py-24 sm:py-32 lg:py-40 border-t border-brand-bone/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease }}
              className="lg:col-span-5"
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-brand-cyan">
                Perguntas frequentes
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
                Antes de enviar, <span className="italic font-light">algumas respostas.</span>
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-brand-bone/65">
                As dúvidas mais comuns de quem está começando um projeto corporativo com a Pher
                Mobile.
              </p>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.1, ease }}
              className="lg:col-span-7"
            >
              {faqs.map((f) => (
                <FaqItem key={f.q} q={f.q} a={f.a} />
              ))}
            </motion.ul>
          </div>
        </div>
      </section>
    </>
  );
}
