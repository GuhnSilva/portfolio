import type { Metadata } from "next";
import Link from "next/link";
import RepoCard from "../components/RepoCard";
import { USUARIO, buscarRepos } from "../lib/github";

export const metadata: Metadata = {
  title: "Projetos | Gustavo",
  description: `Projetos públicos de ${USUARIO} no GitHub`,
};

export default async function Projetos() {
  const repos = await buscarRepos();

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-6 py-16">
      <Link
        href="/"
        className="text-sm text-zinc-500 transition-colors hover:text-foreground"
      >
        ← Voltar
      </Link>

      <header className="mt-6 mb-10">
        <h1 className="text-4xl font-semibold tracking-tight">Projetos</h1>
        <p className="mt-2 text-zinc-500">
          Meus repositórios públicos no{" "}
          <a
            href={`https://github.com/${USUARIO}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground underline underline-offset-4"
          >
            GitHub
          </a>
          , atualizados automaticamente.
        </p>
      </header>

      {repos === null && (
        <p className="rounded-xl border border-zinc-200 p-6 text-zinc-500 dark:border-zinc-800">
          Não consegui carregar os projetos agora. Veja direto em{" "}
          <a
            href={`https://github.com/${USUARIO}?tab=repositories`}
            className="underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/{USUARIO}
          </a>
          .
        </p>
      )}

      {repos?.length === 0 && (
        <p className="text-zinc-500">Nenhum repositório público ainda.</p>
      )}

      <ul className="grid gap-4 sm:grid-cols-2">
        {repos?.map((repo) => (
          <li key={repo.id}>
            <RepoCard repo={repo} />
          </li>
        ))}
      </ul>
    </main>
  );
}
