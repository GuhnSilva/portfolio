import { formatarData, type Repo } from "../lib/github";

export default function RepoCard({ repo }: { repo: Repo }) {
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="card flex h-full flex-col gap-3 rounded-2xl p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold break-all">{repo.name}</h3>
        {repo.stargazers_count > 0 && (
          <span className="shrink-0 text-sm text-zinc-400">
            ★ {repo.stargazers_count}
          </span>
        )}
      </div>

      <p className="flex-1 text-sm leading-6 text-zinc-400">
        {repo.description ?? "Sem descrição."}
      </p>

      {repo.topics && repo.topics.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {repo.topics.slice(0, 5).map((t) => (
            <span
              key={t}
              className="chip rounded-full px-2.5 py-0.5 text-xs text-zinc-300"
            >
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between text-xs text-zinc-500">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-accent" />
          {repo.language ?? "—"}
        </span>
        <span>Atualizado em {formatarData(repo.pushed_at)}</span>
      </div>
    </a>
  );
}
