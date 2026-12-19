import Link from "next/link";
import RepoCard from "./components/RepoCard";
import { USUARIO, buscarRepos } from "./lib/github";

// Edite estes textos para refletir você. São o que o recrutador lê primeiro.
const NOME = "Gustavo Henrique";
const NOME_CURTO = "Gustavo";
const FORMACAO = "Estudante de Análise e Desenvolvimento de Sistemas (4º semestre)";
const LINKEDIN = "https://www.linkedin.com/in/gustavo-henrique-150a89307";
const CARGO = "Desenvolvedor de Software & Analista de TI";
const EMAIL = "ghnobresilva@gmail.com";
const RESUMO =
  "Transformo ideias em produtos que funcionam: de portais e APIs a apps mobile e ferramentas com IA, integrando LLMs aos produtos. Também cuido da infraestrutura de TI no dia a dia: servidores Windows Server, redes, computadores e suporte aos usuários.";

const HABILIDADES: { grupo: string; icone: string; itens: string[] }[] = [
  { grupo: "Web", icone: "◐", itens: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PWA"] },
  { grupo: "Back-end", icone: "◧", itens: ["Laravel (PHP)", "C#", "ASP.NET", "APIs REST", "Supabase"] },
  { grupo: "Mobile", icone: "◨", itens: ["React Native", "Expo"] },
  { grupo: "IA", icone: "◑", itens: ["LLMs", "IA aplicada", "Automação"] },
];

const INFRA: { titulo: string; texto: string; icone: string }[] = [
  {
    titulo: "Windows Server",
    texto:
      "Administração e gerenciamento de servidores Windows Server da empresa.",
    icone: "▣",
  },
  {
    titulo: "Cabeamento estruturado",
    texto: "Passagem e organização de cabos de rede nos setores da empresa.",
    icone: "⌁",
  },
  {
    titulo: "Manutenção de computadores",
    texto: "Manutenção preventiva e corretiva de computadores e periféricos.",
    icone: "⚙",
  },
  {
    titulo: "Suporte a usuários",
    texto: "Atendimento e resolução de chamados dos usuários dos setores.",
    icone: "☎",
  },
];

const DESTAQUES: {
  titulo: string;
  texto: string;
  tags: string[];
  cor: string;
  link?: string;
}[] = [
  {
    titulo: "vidrobus.com.br",
    texto: "Site da Vidrobus, projeto desenvolvido por mim.",
    tags: ["Web", "Site"],
    cor: "from-rose-400 to-orange-400",
    link: "https://vidrobus.com.br",
  },
  {
    titulo: "Portal Vidrobus",
    texto: "Portal web da Vidrobus, desenvolvido para uso real da empresa.",
    tags: ["Web", "Portal"],
    cor: "from-violet-500 to-fuchsia-500",
  },
  {
    titulo: "Nexo Fin",
    texto:
      "Sistema web para gerenciar pagamentos fiscais, centralizando o controle e o acompanhamento em um só lugar.",
    tags: ["Web", "Fiscal", "Financeiro"],
    cor: "from-sky-400 to-indigo-500",
  },
  {
    titulo: "FitConsult",
    texto:
      "API de consultoria fitness: treinos, planos alimentares, avaliações, comunidade e gamificação com conquistas.",
    tags: ["Laravel", "PHP", "API"],
    cor: "from-cyan-400 to-blue-500",
  },
  {
    titulo: "Roteirizador de Entregas",
    texto:
      "App para entregadores: importa a planilha da plataforma, agrupa pacotes por parada, mostra a rota no mapa e confere a carga por QR Code.",
    tags: ["React Native", "Expo", "TypeScript"],
    cor: "from-emerald-400 to-cyan-500",
  },
  {
    titulo: "Mensal do Fut",
    texto:
      "PWA instalável para o futebol mensal do grupo: presença em tempo real, sorteio de times sem repetir parcerias, mensalidade e votação mensal que evolui as cartas dos jogadores.",
    tags: ["PWA", "React", "Supabase", "TypeScript"],
    cor: "from-lime-400 to-emerald-500",
  },
  {
    titulo: "LojaRetro",
    texto:
      "Loja virtual em ASP.NET, feita para praticar back-end, banco de dados e fluxo de compra.",
    tags: ["C#", "ASP.NET"],
    cor: "from-amber-400 to-pink-500",
  },
  {
    titulo: "Editor de vídeo com IA",
    texto:
      "Ferramenta que usa IA e LLMs para editar vídeos sozinha, gerando a versão longa e Shorts.",
    tags: ["IA", "LLMs", "Vídeo"],
    cor: "from-pink-500 to-violet-500",
  },
];

const TECNOLOGIAS = [
  "Next.js", "React", "TypeScript", "Tailwind", "Laravel", "PHP", "C#",
  "ASP.NET", "React Native", "Expo", "PWA", "Supabase", "LLMs", "Windows Server", "Redes", "Git", "APIs REST",
];

const NAV = [
  { href: "#habilidades", label: "Habilidades" },
  { href: "#infra", label: "Infraestrutura" },
  { href: "#destaques", label: "Projetos" },
  { href: "#projetos", label: "GitHub" },
  { href: "#contato", label: "Contato" },
];

function Titulo({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div data-reveal className="mb-12">
      <p className="numero mb-2 text-sm">{n} /</p>
      <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
        {children}
        <span className="texto-gradiente">.</span>
      </h2>
    </div>
  );
}

const BOTAO_PRINCIPAL =
  "inline-flex h-12 items-center rounded-full bg-gradient-to-r from-accent to-accent-2 px-7 font-medium text-black shadow-[0_8px_30px_-8px_rgb(139_92_246/0.7)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_40px_-8px_rgb(34_211_238/0.7)]";

export default async function Home() {
  const repos = await buscarRepos();
  const recentes = repos?.slice(0, 6) ?? [];

  return (
    <>
      <nav className="sticky top-0 z-20 border-b border-white/5 bg-background/60 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#" className="text-lg font-semibold tracking-tight">
            {NOME_CURTO}
            <span className="texto-gradiente">.</span>
          </a>
          <ul className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-foreground">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`mailto:${EMAIL}`}
            className="chip rounded-full px-4 py-1.5 text-sm transition-colors hover:border-accent"
          >
            Contratar
          </a>
        </div>
      </nav>

      <main className="mx-auto w-full max-w-6xl px-6">
        {/* Hero */}
        <section className="grid min-h-[88vh] items-center gap-12 py-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-6">
            <p className="animar chip w-fit rounded-full px-4 py-1.5 font-mono text-sm text-zinc-300">
              <span className="relative mr-2 inline-flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Aberto a oportunidades
            </p>
            <h1
              className="animar text-5xl leading-[1.05] font-semibold tracking-tight sm:text-7xl"
              style={{ animationDelay: "0.1s" }}
            >
              Olá, eu sou
              <br />
              <span className="texto-gradiente">{NOME}</span>
            </h1>
            <h2
              className="animar text-xl text-zinc-300 sm:text-2xl"
              style={{ animationDelay: "0.2s" }}
            >
              {CARGO}
            </h2>
            <p
              className="animar -mt-3 text-sm text-zinc-500"
              style={{ animationDelay: "0.25s" }}
            >
              {FORMACAO}
            </p>
            <p
              className="animar max-w-xl text-lg leading-8 text-zinc-400"
              style={{ animationDelay: "0.3s" }}
            >
              {RESUMO}
            </p>
            <div
              className="animar flex flex-wrap gap-3 pt-2"
              style={{ animationDelay: "0.4s" }}
            >
              <a href="#destaques" className={BOTAO_PRINCIPAL}>
                Ver projetos
              </a>
              <a
                href={`https://github.com/${USUARIO}`}
                target="_blank"
                rel="noopener noreferrer"
                className="card inline-flex h-12 items-center rounded-full px-7 font-medium"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          {/* Cartão de código */}
          <div
            className="animar card rounded-2xl font-mono text-sm shadow-2xl shadow-violet-500/10"
            style={{ animationDelay: "0.35s" }}
          >
            <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
              <span className="h-3 w-3 rounded-full bg-green-400/80" />
              <span className="ml-3 text-xs text-zinc-500">sobre.ts</span>
            </div>
            <pre className="overflow-x-auto p-5 leading-7">
              <code>
                <span className="text-violet-400">const</span>{" "}
                <span className="text-cyan-300">dev</span> = {"{"}
                {"\n"}  nome: <span className="text-emerald-300">&quot;{NOME}&quot;</span>,
                {"\n"}  foco: [
                <span className="text-emerald-300">&quot;web&quot;</span>,{" "}
                <span className="text-emerald-300">&quot;api&quot;</span>,{" "}
                <span className="text-emerald-300">&quot;mobile&quot;</span>,{" "}
                <span className="text-emerald-300">&quot;LLMs&quot;</span>],
                {"\n"}  stack: [
                <span className="text-emerald-300">&quot;Next.js&quot;</span>,{" "}
                <span className="text-emerald-300">&quot;Laravel&quot;</span>,
                {"\n"}          <span className="text-emerald-300">&quot;C#&quot;</span>,{" "}
                <span className="text-emerald-300">&quot;React Native&quot;</span>],
                {"\n"}  projetos: <span className="text-amber-300">{DESTAQUES.length}</span>,
                {"\n"}  disponivel: <span className="text-violet-400">true</span>
                {"\n"}
                {"}"};
              </code>
            </pre>
          </div>
        </section>

        {/* Faixa de tecnologias */}
        <div data-reveal className="marquee -mx-6 overflow-hidden py-6">
          <div className="marquee-trilho">
            {[...TECNOLOGIAS, ...TECNOLOGIAS].map((t, i) => (
              <span
                key={i}
                className="mx-6 text-2xl font-semibold tracking-tight text-zinc-600 sm:text-3xl"
              >
                {t}
                <span className="texto-gradiente ml-12">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* Habilidades */}
        <section id="habilidades" className="scroll-mt-24 py-24">
          <Titulo n="01">Habilidades</Titulo>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HABILIDADES.map((h, i) => (
              <div
                key={h.grupo}
                data-reveal
                style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}
                className="card rounded-2xl p-6"
              >
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="text-xs font-medium tracking-widest text-zinc-400 uppercase">
                    {h.grupo}
                  </h3>
                  <span className="texto-gradiente text-2xl">{h.icone}</span>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {h.itens.map((it) => (
                    <li
                      key={it}
                      className="chip rounded-full px-3 py-1 text-sm text-zinc-200"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Infraestrutura e suporte */}
        <section id="infra" className="scroll-mt-24 py-24">
          <Titulo n="02">Infraestrutura e suporte</Titulo>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INFRA.map((it, i) => (
              <div
                key={it.titulo}
                data-reveal
                style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}
                className="card flex flex-col gap-3 rounded-2xl p-6"
              >
                <span className="texto-gradiente text-3xl">{it.icone}</span>
                <h3 className="text-lg font-semibold">{it.titulo}</h3>
                <p className="text-sm leading-6 text-zinc-400">{it.texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Destaques */}
        <section id="destaques" className="scroll-mt-24 py-24">
          <Titulo n="03">Projetos em destaque</Titulo>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DESTAQUES.map((d, i) => (
              <div
                key={d.titulo}
                data-reveal
                style={{ "--d": `${(i % 3) * 0.08}s` } as React.CSSProperties}
                className="card flex flex-col gap-4 rounded-2xl p-7"
              >
                <div className={`h-1 w-12 rounded-full bg-gradient-to-r ${d.cor}`} />
                <div className="flex items-baseline justify-between">
                  <h3 className="text-xl font-semibold">{d.titulo}</h3>
                  <span className="numero text-xs">0{i + 1}</span>
                </div>
                <p className="flex-1 text-sm leading-6 text-zinc-400">{d.texto}</p>
                <ul className="flex flex-wrap gap-1.5">
                  {d.tags.map((t) => (
                    <li
                      key={t}
                      className="chip rounded-full px-2.5 py-0.5 text-xs text-zinc-300"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                {d.link && (
                  <a
                    href={d.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-accent-2 hover:underline"
                  >
                    Visitar site ↗
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Repositórios do GitHub */}
        <section id="projetos" className="scroll-mt-24 py-24">
          <div className="flex items-end justify-between gap-4">
            <Titulo n="04">No GitHub</Titulo>
            <Link
              href="/projetos"
              className="mb-12 text-sm text-zinc-400 transition-colors hover:text-foreground"
            >
              Ver todos →
            </Link>
          </div>
          {recentes.length > 0 ? (
            <ul className="grid gap-5 sm:grid-cols-2">
              {recentes.map((r) => (
                <li key={r.id} data-reveal>
                  <RepoCard repo={r} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-zinc-400">
              Veja meus projetos direto em{" "}
              <a
                className="underline"
                href={`https://github.com/${USUARIO}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/{USUARIO}
              </a>
              .
            </p>
          )}
        </section>

        {/* Contato */}
        <section id="contato" className="scroll-mt-24 py-24">
          <div
            data-reveal
            className="card rounded-3xl p-10 text-center sm:p-20"
          >
            <p className="numero mb-3 text-sm">05 /</p>
            <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
              Vamos <span className="texto-gradiente">conversar</span>?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-zinc-400">
              Aberto a oportunidades e novos projetos. Me chame por e-mail ou
              LinkedIn, ou veja meu código no GitHub.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${EMAIL}`} className={BOTAO_PRINCIPAL}>
                {EMAIL}
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="card inline-flex h-12 items-center rounded-full px-7 font-medium"
              >
                LinkedIn ↗
              </a>
              <a
                href={`https://github.com/${USUARIO}`}
                target="_blank"
                rel="noopener noreferrer"
                className="card inline-flex h-12 items-center rounded-full px-7 font-medium"
              >
                github.com/{USUARIO} ↗
              </a>
            </div>
          </div>
        </section>

        <footer className="border-t border-white/5 py-8 text-sm text-zinc-500">
          © {new Date().getFullYear()} {NOME}
        </footer>
      </main>
    </>
  );
}
