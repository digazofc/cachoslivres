import { createFileRoute } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Check, X, ShieldCheck, Smartphone, Lock, Sparkles, ArrowRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import ebook from "@/assets/ebook.png.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import curls from "@/assets/curls.jpg.asset.json";
import { CHECKOUT_URL, initPixel, track } from "@/lib/tracking";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Projeto Cachos Livres — Volte pro seu cacheado em 15 dias" },
      { name: "description", content: "O plano caseiro de 15 dias pra quem fez progressiva voltar pro cabelo cacheado natural. Sem produtos caros, sem salão. Só R$ 19,90." },
      { property: "og:title", content: "Projeto Cachos Livres — Volte pro seu cacheado em 15 dias" },
      { property: "og:description", content: "Sem produtos caros. Sem procedimentos caríssimos. Só R$ 19,90." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Cta({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <a
      href={CHECKOUT_URL}
      onClick={() => track("InitiateCheckout")}
      className={`group inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-5 text-center text-base font-extrabold uppercase tracking-wide shadow-[var(--shadow-soft)] transition-transform hover:-translate-y-0.5 sm:w-auto sm:text-lg ${dark ? "bg-accent text-accent-foreground" : "bg-cta text-primary-foreground"}`}
    >
      {children}
      <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" />
    </a>
  );
}

function Micro({ className = "" }: { className?: string }) {
  return (
    <p className={`mt-3 text-sm text-muted-foreground ${className}`}>
      Acesso imediato • Pagamento único de R$ 19,90 • Garantia de 7 dias
    </p>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.3em] text-accent">{children}</p>;
}

const pains = [
  <>A raiz nasce <b>do jeito que você nasceu</b>, e o resto continua liso, escorrido, sem vida.</>,
  <>Você olha foto antiga e pensa: <i>"cadê aquela mulher?"</i></>,
  <>Cada progressiva custa R$ 150, R$ 200, R$ 300… e <b>3 meses depois tá tudo igual</b>.</>,
  <>Já gastou uma fortuna em máscara, ativo, "kit transição", e <b>nada devolveu seus cachos</b>.</>,
  <>Te disseram que voltar pro natural leva 1, 2 anos. <b>E você já tá cansada de esperar.</b></>,
] as const;

const phases = [
  { days: "Dias 1 a 5", title: "Libertar o fio", text: "Fim da chapinha, do secador e da química. A lavagem certa e o resgate do fio alisado com o que você tem em casa.", result: "Seu cabelo para de piorar." },
  { days: "Dias 6 a 10", title: "Despertar os cachos", text: "As técnicas caseiras que devolvem forma de cacho à parte alisada e fazem ela acompanhar a raiz: fitagem, dedoliss, texturização com tranças, bantu knots e bobs.", result: "Raiz e comprimento viram um cabelo só." },
  { days: "Dias 11 a 15", title: "Assumir seu natural", text: "Sua rotina definitiva de finalização, o guia pra decidir o corte sem trauma e o plano pra nunca mais voltar pra progressiva.", result: "Você sai de casa com o cabelo com que nasceu." },
] as const;

const items = [
  ["Plano dia a dia de 15 dias", "você sabe exatamente o que fazer, sem achismo"],
  ["Técnicas caseiras de texturização", "a parte alisada volta a ter forma de cacho"],
  ["Guia do corte sem trauma", "cortar tudo, aos poucos ou não cortar: você decide sem medo"],
  ["Receitas e cronograma capilar caseiro", "hidratação, nutrição e reconstrução com ingredientes de cozinha e farmácia"],
  ["Lista de produtos baratos que funcionam", "chega de gastar com o que não serve"],
  ["Finalização pra cada tipo", "ondulado, cacheado, crespo: definição que dura o dia todo"],
  ["Plano anti-recaída", "o que fazer no dia em que bater vontade de alisar de novo"],
] as const;

const objections = [
  ["Meu cabelo ainda tá cheio de progressiva.", "É exatamente pra você. O plano foi feito pra quem está agora com a raiz natural e o comprimento alisado."],
  ["Vou ter que gastar com produto caro?", "Não. O método usa ingredientes caseiros e produtos baratos de farmácia e mercado. Esse é o ponto."],
  ["Vou ter que raspar a cabeça?", "Não. Você entende suas opções e escolhe a sua, sem pressão."],
  ["Já tentei de tudo.", "Você tentou peças soltas. Aqui é uma sequência de 15 dias, cada etapa prepara a próxima."],
  ["Não tenho tempo.", "Os cuidados diários são rápidos e cabem na rotina de quem trabalha, estuda e cuida de casa."],
] as const;

const faq = [
  ["Pra quem é?", "Pra mulheres que nasceram com cabelo cacheado, crespo ou ondulado, alisaram e querem voltar pro natural."],
  ["Preciso comprar produtos caros?", "Não. O método é caseiro e usa opções baratas."],
  ["Como recebo?", "Por e-mail, logo após o pagamento."],
  ["Preciso cortar o cabelo?", "Não obrigatoriamente. O plano te ajuda a decidir."],
  ["Posso ler no celular?", "Sim, em qualquer celular, tablet ou computador."],
  ["E se eu não gostar?", "Você tem 7 dias de garantia com reembolso total."],
] as const;

function Index() {
  useEffect(() => {
    initPixel();
    track("ViewContent");
  }, []);

  return (
    <main className="overflow-x-hidden bg-background text-foreground">
      {/* Topo */}
      <div className="bg-gradient-to-r from-violet-800 via-purple-700 to-fuchsia-600 px-4 py-3 text-center text-[11px] font-extrabold uppercase tracking-[0.12em] text-white sm:text-sm">
        OFERTA ESPECIAL DE LANÇAMENTO • APROVEITE ENQUANTO ESTÁ DISPONÍVEL • R$ 19,90
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-hero">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 pb-16 pt-8 sm:px-6 md:grid-cols-2 md:gap-12 md:px-8 md:pb-24 md:pt-16">
          <div className="animate-rise text-center md:text-left">
            <p className="mx-auto inline-flex rounded-full border border-primary/15 bg-white/80 px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-primary shadow-sm md:mx-0 sm:text-xs">Projeto Cachos Livres • Método de 15 dias</p>
            <h1 className="mx-auto mt-4 max-w-[15ch] text-[clamp(2.35rem,8.5vw,4.5rem)] leading-[0.98] text-espresso md:mx-0 lg:text-7xl">
              Recupere a beleza do seu <span className="font-script block text-[clamp(3.1rem,11vw,5.4rem)] leading-[1.02] text-accent lg:text-8xl">cabelo cacheado</span>
              com um plano de <span className="text-gradient">15 dias</span>
            </h1>
            <p className="mt-5 text-base font-extrabold text-primary sm:text-lg">Sua jornada de volta ao natural começa com um passo de cada vez.</p>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg md:mx-0">
              O plano caseiro, passo a passo, pra mulheres cacheadas e crespas que alisaram o cabelo e querem voltar pro natural. Em 15 dias você desperta a forma dos seus cachos, une a raiz com o comprimento e larga a chapinha de vez, usando o que já tem em casa ou produtos baratos de farmácia.
            </p>
            <ul className="mt-6 flex flex-wrap justify-center gap-2 text-sm font-semibold md:justify-start">
              {["Sem produtos caros", "Sem salão", "Sem procedimentos caríssimos"].map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5">
                  <X className="size-4 text-destructive" /> {t}
                </li>
              ))}
              <li className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-primary-foreground">
                <Check className="size-4" /> Só R$ 19,90
              </li>
            </ul>
            <div className="mt-8 flex flex-col items-center md:items-start">
              <Cta>Quero meus cachos naturais de volta</Cta>
              <Micro />
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm md:max-w-none">
            <img src={hero.url} alt="Mulher brasileira com cachos naturais volumosos" fetchPriority="high" decoding="async" width={896} height={1120} className="aspect-[4/5] w-full rounded-[2rem] border border-white/70 bg-white/70 object-cover shadow-[0_28px_70px_-28px_rgba(91,33,182,.45)]" />
            <img src={ebook.url} alt="E-book Projeto Cachos Livres em 15 dias" width={620} height={620} className="animate-floaty absolute -bottom-10 -left-6 w-44 drop-shadow-2xl sm:w-56 md:-left-14" />
          </div>
        </div>
      </section>

      {/* O que recebe */}
      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1fr_1.2fr]">
          <img src={ebook.url} alt="Capa do e-book Projeto Cachos Livres" loading="lazy" width={620} height={620} className="mx-auto w-full max-w-sm drop-shadow-2xl" />
          <div>
            <Eyebrow>Tudo o que você recebe</Eyebrow>
            <h2 className="text-3xl font-bold sm:text-4xl">Um caminho completo, do primeiro lavado ao seu cacho definido.</h2>
            <ul className="mt-8 space-y-4">
              {items.map(([t, d]) => (
                <li key={t} className="flex gap-4">
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-4" />
                  </span>
                  <p className="min-w-0 leading-relaxed"><b>{t}</b> <span className="text-muted-foreground">→ {d}</span></p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Dor */}
      <section className="bg-gradient-to-br from-violet-950 via-purple-900 to-fuchsia-900 px-5 py-20 text-cream">
        <div className="mx-auto max-w-3xl">
          <Eyebrow>Isso é com você?</Eyebrow>
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
            Você nasceu cacheada. Mas faz tanto tempo que alisa que já nem lembra como era.
          </h2>
          <ul className="mt-10 space-y-4">
            {pains.map((p, i) => (
              <li key={i} className="flex gap-4 rounded-2xl border border-cream/15 bg-cream/5 p-5 text-base leading-relaxed sm:text-lg">
                <X className="mt-1 size-5 shrink-0 text-accent" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 font-script text-4xl  leading-snug">
            "Você não precisa de mais um procedimento. Nem de mais um produto caro. Você precisa de um caminho. E é isso que ninguém te deu até agora."
          </p>
        </div>
      </section>

      {/* Solução */}
      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <img src={curls.url} alt="Mulher tocando seus cachos crespos naturais" loading="lazy" width={896} height={1120} className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-[var(--shadow-soft)]" />
          <div>
            <Eyebrow>A virada</Eyebrow>
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
              Seu cabelo cacheado não foi embora. Ele só precisa de 15 dias e do método certo pra voltar.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              O <b className="text-foreground">Projeto Cachos Livres</b> é o plano de 15 dias pra mulheres que alisaram e querem o cabelo de raiz de volta.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Dia a dia, você vai saber exatamente o que fazer: como parar de agredir o fio, como despertar a forma do cacho, como unir a raiz com o comprimento alisado e como montar uma rotina simples, barata, que cabe no seu bolso e na sua vida.
            </p>
            <blockquote className="mt-8 border-l-4 border-accent pl-5 font-script text-3xl ">
              Ninguém precisa te vender seus cachos. Eles já são seus. Você só precisa aprender a trazer eles de volta.
            </blockquote>
          </div>
        </div>
      </section>

      {/* Plano */}
      <section className="bg-secondary px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <Eyebrow>O método</Eyebrow>
            <h2 className="text-3xl font-bold sm:text-5xl">O plano de 15 dias</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {phases.map((p, i) => (
              <article key={p.title} className="relative rounded-3xl bg-card p-7 shadow-[var(--shadow-soft)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_55px_-28px_rgba(124,58,237,.55)]">
                <span className="font-serif text-7xl text-gradient">0{i + 1}</span>
                <p className="mt-2 text-xs font-extrabold uppercase tracking-[0.2em] text-accent">{p.days}</p>
                <h3 className="mt-2 text-2xl font-bold uppercase">{p.title}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{p.text}</p>
                <p className="mt-5 border-t border-border pt-4 font-script text-2xl ">{p.result}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Cta>Começar meu dia 1 agora</Cta>
          </div>
        </div>
      </section>

      {/* Objeções */}
      <section className="bg-muted px-5 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <Eyebrow>"Mas e se…"</Eyebrow>
            <h2 className="text-3xl font-bold sm:text-4xl">Tudo o que pode estar passando pela sua cabeça</h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {objections.map(([q, a]) => (
              <div key={q} className="rounded-2xl border border-border bg-card p-6 transition-all duration-500 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_20px_45px_-30px_rgba(124,58,237,.6)]">
                <p className="font-script text-3xl ">"{q}"</p>
                <p className="mt-3 leading-relaxed text-muted-foreground">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-secondary px-5 py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-3xl font-bold sm:text-4xl">Perguntas frequentes</h2>
          <Accordion type="single" collapsible className="mt-10">
            {faq.map(([q, a]) => (
              <AccordionItem key={q} value={q} className="border-border">
                <AccordionTrigger className="text-left text-lg font-semibold">{q}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Oferta */}
      <section id="oferta" className="bg-gradient-to-br from-violet-950 via-purple-900 to-fuchsia-900 px-5 py-20 text-cream">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>A conta que ninguém faz</Eyebrow>
          <h2 className="text-3xl font-bold leading-tight sm:text-5xl">Quanto você já gastou pra esconder o cabelo com que nasceu?</h2>
          <div className="mt-10 overflow-hidden rounded-3xl border border-cream/15 text-left">
            {[
              ["Uma progressiva", "R$ 150 a R$ 300 (a cada 3 meses)"],
              ["Kit \"transição\" de marca", "R$ 120+"],
              ["Corte e tratamento em salão especializado", "R$ 200+"],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 border-b border-cream/15 px-5 py-4">
                <span className="min-w-0">{k}</span>
                <span className="text-right text-cream/70 line-through decoration-accent">{v}</span>
              </div>
            ))}
            <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 bg-cta px-5 py-5 font-extrabold text-accent-foreground">
              <span>Projeto Cachos Livres</span>
              <span className="text-right">R$ 19,90, uma vez só</span>
            </div>
          </div>
          <p className="mt-8 font-script text-3xl ">Menos que um lanche pra ter seus cachos de volta. Pra sempre.</p>

          <div className="mx-auto mt-10 max-w-md rounded-3xl bg-cream p-8 text-espresso shadow-2xl">
            <img src={ebook.url} alt="" loading="lazy" width={620} height={620} className="mx-auto -mt-20 w-40" />
            <p className="mt-2 text-sm font-bold uppercase tracking-widest">Por apenas</p>
            <p className="font-serif text-7xl text-gradient">R$ 19,90</p>
            <p className="mt-2 text-sm">Pagamento único • Acesso imediato no celular • Seu pra sempre</p>
            <div className="mt-6"><Cta>Quero voltar pro meu cacheado por R$ 19,90</Cta></div>
            <div className="mt-5 flex justify-center gap-5 text-xs">
              <span className="inline-flex items-center gap-1"><Lock className="size-3.5" /> Pagamento seguro</span>
              <span className="inline-flex items-center gap-1"><Smartphone className="size-3.5" /> Acesso imediato</span>
            </div>
          </div>
        </div>
      </section>

      {/* Garantia */}
      <section className="px-5 py-20">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 rounded-[2rem] border-2 border-accent/40 bg-card p-8 text-center sm:p-12 md:flex-row md:text-left">
          <div className="grid size-32 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
            <div className="text-center">
              <ShieldCheck className="mx-auto size-10" />
              <p className="mt-1 text-xs font-extrabold uppercase">7 dias</p>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold">Seus cachos de volta ou seu dinheiro de volta.</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Comece o plano hoje. Se em até 7 dias após a compra você sentir que o Projeto Cachos Livres não é pra você, peça o reembolso pela plataforma de pagamento e receba 100% do valor. Sem perguntas, sem burocracia. O risco é todo nosso.
            </p>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="relative bg-gradient-to-br from-violet-950 via-purple-900 to-fuchsia-900 px-5 py-24 text-center text-cream [background-image:radial-gradient(50%_60%_at_50%_0%,oklch(0.55_0.22_305/.5),transparent)]">
        <div className="mx-auto max-w-3xl">
          <Sparkles className="mx-auto size-8 text-accent" />
          <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-5xl">
            Daqui a 15 dias você pode estar marcando mais uma progressiva. <span className="italic text-accent">Ou se olhando no espelho com o cabelo com que nasceu.</span>
          </h2>
          <p className="mt-6 text-lg text-cream/80">Sem produtos caros. Sem procedimentos caríssimos. Só você, seus cachos e R$ 19,90.</p>
          <div className="mt-10"><Cta dark>Eu escolho meus cachos naturais</Cta></div>
          <p className="mt-3 text-sm text-cream/60">Acesso imediato • Garantia de 7 dias • Pagamento seguro</p>
        </div>
      </section>

      <footer className="bg-gradient-to-br from-violet-950 via-purple-900 to-fuchsia-900 px-5 pb-10 text-center text-xs text-cream/70">
        <p>© {new Date().getFullYear()} Projeto Cachos Livres. Produto digital. Resultados variam de acordo com cada cabelo e com a aplicação do plano.</p>
      </footer>
    </main>
  );
}
