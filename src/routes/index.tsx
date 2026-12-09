import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, X, ShieldCheck, Smartphone, Lock, Sparkles, ArrowRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import ebook from "@/assets/ebook.png.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import curls from "@/assets/curls.jpg.asset.json";
import antes1 from "@/assets/antes1.jpg.asset.json";
import antes2 from "@/assets/antes2.jpg.asset.json";
import depois1 from "@/assets/depois1.jpg.asset.json";
import depois2 from "@/assets/depois2.jpg.asset.json";
import cliente1 from "@/assets/cliente1.jpg.asset.json";
import cliente2 from "@/assets/cliente2.jpg.asset.json";
import cliente3 from "@/assets/cliente3.jpg.asset.json";
import cliente4 from "@/assets/cliente4.jpg.asset.json";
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
      onClick={() => {
        track("InitiateCheckout");
        try {
          sessionStorage.setItem("cachosCheckoutStartedAt", String(Date.now()));
        } catch {
          // A oferta de retorno continua disponível pelo botão voltar mesmo sem storage.
        }
      }}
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
  { days: "Dias 1 a 5", title: "Organizar", text: "Entenda seu cabelo, reduza agressões e comece uma rotina de cuidado para a raiz e o comprimento.", result: "Você sabe por onde começar." },
  { days: "Dias 6 a 10", title: "Texturizar", text: "Aprenda fitagem, dedoliss e outras formas de valorizar a raiz natural enquanto lida com a parte alisada.", result: "Mais opções para arrumar as duas texturas." },
  { days: "Dias 11 a 15", title: "Continuar", text: "Monte sua rotina e escolha se prefere cortar aos poucos ou seguir a transição sem pressa.", result: "Um plano possível para sua realidade." },
] as const;

const items = [
  ["Plano prático de 15 dias", "uma rotina simples para começar sua transição"],
  ["Cuidados para duas texturas", "como cuidar da raiz natural e do comprimento com química"],
  ["Texturização e finalização", "formas de valorizar os cachos enquanto o cabelo cresce"],
  ["Cronograma e produtos acessíveis", "cuidados possíveis com itens de farmácia e mercado"],
  ["Guia de corte e continuidade", "decida se quer cortar agora ou fazer a transição aos poucos"],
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
  const [showExitOffer, setShowExitOffer] = useState(false);
  const exitShown = useRef(false);

  useEffect(() => {
    initPixel();
    track("ViewContent");

    const revealOffer = () => {
      if (exitShown.current) return;
      exitShown.current = true;
      setShowExitOffer(true);
    };

    const onMouseLeave = (event: MouseEvent) => {
      if (!event.relatedTarget && event.clientY <= 0) revealOffer();
    };
    let lastHash = window.location.hash;
    const onHashChange = () => { lastHash = window.location.hash; };
    const onPopState = () => {
      // Links internos (#oferta) também disparam popstate: ignora quando só o âncora mudou.
      if (window.location.hash !== lastHash) { lastHash = window.location.hash; return; }
      revealOffer();
      window.history.pushState({ cachosExitOffer: true }, "", window.location.href);
    };

    window.addEventListener("mouseout", onMouseLeave);
    window.addEventListener("popstate", onPopState);
    window.addEventListener("hashchange", onHashChange);

    // Mantém uma entrada de histórico para detectar o botão voltar no celular.
    window.history.pushState({ cachosExitOffer: true }, "", window.location.href);

    return () => {
      window.removeEventListener("mouseout", onMouseLeave);
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  return (
    <main className="overflow-x-hidden bg-background text-foreground">
      {showExitOffer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-offer-title"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowExitOffer(false);
          }}
        >
          <div className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-white/20 bg-gradient-to-br from-violet-950 via-purple-900 to-fuchsia-900 p-6 text-center text-white shadow-2xl sm:p-8">
            <button
              type="button"
              aria-label="Fechar oferta"
              onClick={() => setShowExitOffer(false)}
              className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-white/15 text-xl text-white transition hover:bg-white/25"
            >×</button>
            <p className="mb-3 inline-flex rounded-full border border-fuchsia-200/30 bg-white/10 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-fuchsia-100">
              Uma condição especial antes de você sair
            </p>
            <h2 id="exit-offer-title" className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
              Espera! Que tal começar pagando ainda menos?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
              Você viu o Projeto Cachos Livres por R$ 19,90. Se o preço ainda era uma dúvida, liberamos uma condição especial para você começar agora.
            </p>
            <div className="mt-6 rounded-2xl border border-white/15 bg-white/10 px-4 py-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">Sua oferta especial</p>
              <p className="mt-2 text-sm text-white/60 line-through">De R$ 97,00</p>
              <p className="mt-1 text-6xl font-black tracking-tight text-white sm:text-7xl">R$ 12,50</p>
              <p className="mt-2 text-xs text-white/75">Pagamento único • Acesso digital</p>
            </div>
            <a
              href="https://pay.cakto.com.br/za5596c"
              onClick={() => {
                track("InitiateDownsellCheckout");
                setShowExitOffer(false);
              }}
              className="mt-6 flex min-h-16 w-full items-center justify-center rounded-full bg-white px-5 py-4 text-base font-black uppercase leading-tight text-violet-950 shadow-[0_12px_32px_rgba(0,0,0,.28)] transition hover:-translate-y-0.5 hover:bg-fuchsia-50 sm:text-lg"
            >
              SIM! QUERO GARANTIR POR R$ 12,50 <ArrowRight className="ml-2 size-5 shrink-0" />
            </a>
            <button
              type="button"
              onClick={() => setShowExitOffer(false)}
              className="mt-4 text-xs font-medium text-white/65 underline underline-offset-4 hover:text-white"
            >
              Não, vou deixar essa condição passar
            </button>
          </div>
        </div>
      )}
      {/* Topo */}
      <div className="bg-gradient-to-r from-violet-800 via-purple-700 to-fuchsia-600 px-4 py-3 text-center text-[11px] font-extrabold uppercase tracking-[0.12em] text-white sm:text-sm">
        CONDIÇÃO ESPECIAL DE LANÇAMENTO • GUIA DIGITAL POR R$ 19,90
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-hero">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 pb-16 pt-8 sm:px-6 md:grid-cols-2 md:gap-12 md:px-8 md:pb-24 md:pt-16">
          <div className="animate-rise text-center md:text-left">
            <p className="mx-auto inline-flex rounded-full border border-border bg-card/90 px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-primary shadow-sm md:mx-0 sm:text-xs">Projeto Cachos Livres • Método de 15 dias</p>
            <h1 className="mx-auto mt-4 max-w-[15ch] text-[clamp(2.35rem,8.5vw,4.5rem)] leading-[0.98] text-espresso md:mx-0 lg:text-7xl">
              Fez progressiva e quer voltar aos seus <span className="font-script block text-[clamp(3.1rem,11vw,5.4rem)] leading-[1.02] text-accent lg:text-8xl">cachos naturais?</span>
              Comece com um plano de <span className="text-gradient">15 dias</span>
            </h1>
            <p className="mt-5 text-base font-extrabold text-primary sm:text-lg">Cuide da raiz que está crescendo e aprenda a lidar com as duas texturas sem desespero.</p>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg md:mx-0">
              O guia é para quem ainda tem química de progressiva no comprimento e a raiz natural crescendo. Você aprende a cuidar das duas texturas, valorizar a raiz cacheada e escolher como fazer sua transição — sem depender de salão ou produtos caros.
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
      <section className="px-5 py-14">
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

      {/* Solução */}
      <section className="px-5 py-14">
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
      <section className="bg-secondary px-5 py-14">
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

      {/* Antes e depois + cacheadas */}
      <section className="px-5 py-14">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <Eyebrow>Antes e depois</Eyebrow>
            <h2 className="text-3xl font-bold sm:text-5xl">Da progressiva aos <span className="font-script text-5xl text-accent sm:text-6xl">cachos</span></h2>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {[[antes1, depois1], [antes2, depois2]].map(([a, d], i) => (
              <div key={i} className="grid grid-cols-2 gap-2 rounded-3xl bg-card p-2">
                {[[a, "Antes"], [d, "Depois"]].map(([img, label]) => (
                  <figure key={label as string} className="relative overflow-hidden rounded-2xl">
                    <img src={(img as { url: string }).url} alt={`${label} da transição capilar`} loading="lazy" width={640} height={800} className="aspect-[4/5] w-full object-cover" />
                    <figcaption className={`absolute left-2 top-2 rounded-full px-3 py-1 text-xs font-extrabold uppercase text-white ${label === "Antes" ? "bg-black/60" : "bg-cta"}`}>{label as string}</figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
          <h3 className="mt-14 text-center text-2xl font-bold sm:text-3xl">Mulheres que assumiram seus cachos</h3>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[cliente1, cliente2, cliente3, cliente4].map((c, i) => (
              <img key={i} src={c.url} alt="Mulher com cachos naturais" loading="lazy" width={640} height={800} className="aspect-[4/5] w-full rounded-2xl object-cover" />
            ))}
          </div>
        </div>
      </section>

      {/* Dúvidas e objeções */}
      <section className="bg-muted px-5 py-14">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <Eyebrow>Antes de começar</Eyebrow>
            <h2 className="text-3xl font-bold sm:text-4xl">Suas dúvidas, respondidas sem enrolação</h2>
          </div>
          <Accordion type="single" collapsible className="mt-8">
            {[
              ["Ainda tenho progressiva no cabelo. O guia serve pra mim?", "Sim. Ele foi pensado justamente para quem ainda tem química no comprimento e a raiz natural está crescendo. Você aprende a cuidar das duas texturas. O guia não retira a química nem reverte o alisamento já feito."],
              ["O que vou aprender nos primeiros 15 dias?", "Você vai aprender estratégias para atravessar o começo da transição com menos transtornos: penteados para disfarçar a diferença entre raiz e comprimento, técnicas de texturização e finalização, receitas e cuidados práticos para valorizar a curvatura natural que está crescendo."],
              ["Em 30 a 90 dias já posso ver meus cachos?", "Com uma rotina consistente, algumas pessoas podem notar evolução na saúde, definição e aparência da raiz natural ao longo de 30 a 90 dias. O guia reúne cuidados e estratégias para ajudar você a aproveitar melhor essa fase e tornar a transição mais prática. Cada cabelo responde de um jeito: a parte que recebeu progressiva não volta a ser natural apenas com receitas ou cuidados, e a transição completa depende do crescimento e da decisão de cortar a parte alisada."],
              ["O método promete acabar com anos de transição em 15 dias?", "Os 15 dias são um plano inicial para organizar os cuidados e ensinar estratégias para lidar melhor com as duas texturas — não uma promessa de que todo o cabelo estará natural nesse prazo. A proposta é ajudar você a passar pela fase com mais confiança, opções de penteados e uma rotina possível."],
              ["Vou precisar cortar tudo?", "Não. Você pode fazer a transição aos poucos. O guia apresenta opções para você decidir o que faz sentido para seu cabelo e seu momento."],
              ["Preciso comprar produtos caros?", "Não. O material prioriza cuidados acessíveis e opções de farmácia e mercado. Você pode adaptar a rotina ao que já tem."],
              ["Como recebo e onde posso acessar?", "O material é digital e chega por e-mail após a confirmação do pagamento. Você pode ler pelo celular, tablet ou computador."],
              ["E se eu não gostar?", "Você tem 7 dias de garantia para solicitar o reembolso pela plataforma de pagamento, conforme as condições do checkout."],
            ].map(([q, a]) => (
              <AccordionItem key={q} value={q ?? ""} className="border-border">
                <AccordionTrigger className="text-left text-base font-semibold sm:text-lg">{q}</AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Oferta */}
      <section id="oferta" className="dark-promo bg-gradient-to-br from-violet-950 via-purple-900 to-fuchsia-900 px-5 py-14 text-cream">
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
          <p className="mt-8 font-script text-3xl ">Um primeiro passo acessível para cuidar da sua transição com mais segurança.</p>

          <div className="mx-auto mt-10 max-w-md rounded-3xl border border-border bg-card p-8 text-card-foreground shadow-2xl">
            <img src={ebook.url} alt="" loading="lazy" width={620} height={620} className="mx-auto -mt-20 w-40" />
            <p className="mt-2 text-sm font-extrabold uppercase tracking-widest text-card-foreground">Por apenas</p>
            <p className="font-serif text-7xl text-gradient">R$ 19,90</p>
            <p className="mt-2 text-sm text-card-foreground/80">Pagamento único • Acesso imediato no celular • Seu pra sempre</p>
            <div className="mt-6"><Cta>Quero voltar pro meu cacheado por R$ 19,90</Cta></div>
            <div className="mt-5 flex justify-center gap-5 text-xs text-card-foreground/80">
              <span className="inline-flex items-center gap-1"><Lock className="size-3.5" /> Pagamento seguro</span>
              <span className="inline-flex items-center gap-1"><Smartphone className="size-3.5" /> Acesso imediato</span>
            </div>
          </div>
        </div>
      </section>

      {/* Garantia */}
      <section className="px-5 py-14">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 rounded-[2rem] border-2 border-accent/40 bg-card p-8 text-center sm:p-12 md:flex-row md:text-left">
          <div className="grid size-32 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
            <div className="text-center">
              <ShieldCheck className="mx-auto size-10" />
              <p className="mt-1 text-xs font-extrabold uppercase">7 dias</p>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold">Conheça o guia por 7 dias, sem ficar no escuro.</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Você tem 7 dias após a compra para conhecer o material. Se decidir que ele não é para você, pode solicitar o reembolso pela plataforma de pagamento, conforme a garantia informada no checkout.
            </p>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="dark-promo relative overflow-hidden bg-gradient-to-br from-violet-950 via-purple-900 to-fuchsia-900 px-5 py-16 text-center text-cream [background-image:radial-gradient(50%_60%_at_50%_0%,oklch(0.55_0.22_305/.5),transparent)]">
        <div className="mx-auto max-w-5xl">
          <Sparkles className="mx-auto size-8 text-accent" />
          <p className="mt-4 font-mono text-xs font-bold uppercase tracking-[0.28em] text-accent">Seu próximo passo começa aqui</p>
          <h2 className="mx-auto mt-4 max-w-4xl text-3xl font-bold leading-tight sm:text-5xl">
            Chega de passar pela transição sem saber o que fazer.
            <span className="mt-2 block italic text-accent">Você não precisa enfrentar essa fase no improviso.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-cream/80 sm:text-lg">
            Tenha um plano de 15 dias com cuidados, penteados e técnicas para lidar com a raiz natural e o comprimento com progressiva — no seu ritmo e sem precisar gastar com salão ou produtos caros.
          </p>

          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 items-center gap-3 sm:gap-5 md:grid-cols-[1fr_1fr_0.85fr]">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/10 shadow-xl">
              <img src={hero.url} alt="Mulher com cabelos cacheados naturais" loading="lazy" decoding="async" width={896} height={1120} className="aspect-[4/5] w-full object-cover" />
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/10 shadow-xl">
              <img src={curls.url} alt="Cachos naturais definidos e volumosos" loading="lazy" decoding="async" width={896} height={1120} className="aspect-[4/5] w-full object-cover" />
            </div>
            <div className="col-span-2 mx-auto w-full max-w-[190px] rounded-2xl border border-white/15 bg-white/10 p-3 shadow-xl md:col-span-1 md:max-w-none">
              <img src={ebook.url} alt="Capa do e-book Projeto Cachos Livres" loading="lazy" decoding="async" width={620} height={620} className="mx-auto aspect-square w-full object-contain drop-shadow-2xl" />
              <p className="mt-2 text-xs font-bold uppercase tracking-wider text-cream/90">Guia digital • Acesso imediato</p>
            </div>
          </div>

          <div className="mx-auto mt-10 max-w-xl rounded-3xl border border-white/15 bg-white/10 px-5 py-7 shadow-2xl backdrop-blur-sm">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cream/75">Comece hoje por apenas</p>
            <p className="mt-2 font-serif text-6xl text-accent sm:text-7xl">R$ 19,90</p>
            <div className="mt-7"><Cta dark>Quero começar meu plano de 15 dias</Cta></div>
            <p className="mt-4 text-sm text-cream/70">Acesso imediato • Garantia de 7 dias • Pagamento seguro</p>
          </div>
        </div>
      </section>

      <footer className="dark-promo bg-gradient-to-br from-violet-950 via-purple-900 to-fuchsia-900 px-5 pb-10 text-center text-xs text-cream/70">
        <p>© {new Date().getFullYear()} Projeto Cachos Livres. Produto digital. Resultados variam de acordo com cada cabelo e com a aplicação do plano.</p>
      </footer>
    </main>
  );
}
