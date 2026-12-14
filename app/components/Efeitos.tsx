"use client";

import { useEffect } from "react";

// Dois efeitos globais:
// 1) "holofote": cards .card recebem a posição do mouse (--mx/--my)
// 2) revelação: elementos [data-reveal] aparecem suavemente ao entrar na tela
export default function Efeitos() {
  useEffect(() => {
    const raiz = document.documentElement;

    const aoMover = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        ".card",
      );
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", aoMover, { passive: true });

    const reduzido = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let obs: IntersectionObserver | undefined;
    if (!reduzido) {
      raiz.classList.add("reveal-ready");
      obs = new IntersectionObserver(
        (entradas) => {
          for (const en of entradas) {
            if (en.isIntersecting) {
              en.target.classList.add("visivel");
              obs?.unobserve(en.target);
            }
          }
        },
        { threshold: 0.12 },
      );
      document
        .querySelectorAll("[data-reveal]")
        .forEach((el) => obs!.observe(el));
    }

    return () => {
      document.removeEventListener("pointermove", aoMover);
      obs?.disconnect();
      raiz.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
