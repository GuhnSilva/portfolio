export const USUARIO = "GuhnSilva";

export type Repo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
  topics?: string[];
  pushed_at: string;
};

export async function buscarRepos(): Promise<Repo[] | null> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${USUARIO}/repos?sort=pushed&per_page=100`,
      {
        headers: { Accept: "application/vnd.github+json" },
        // Cache de 1 hora para não estourar o limite da API
        next: { revalidate: 3600 },
      },
    );
    if (!res.ok) return null;
    const repos: Repo[] = await res.json();
    return repos
      .filter((r) => !r.fork && !r.archived)
      .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at));
  } catch {
    return null;
  }
}

export function formatarData(iso: string) {
  return new Date(iso).toLocaleDateString("pt-BR", {
    month: "short",
    year: "numeric",
  });
}
