"use client";

import { useEffect, useRef } from "react";

// Gerador pseudo-aleatório com semente fixa: servidor e cliente geram
// as mesmas estrelas (evita erro de hidratação).
function gerarEstrelas(qtd: number, semente: number, cor: string) {
  let s = semente;
  const rnd = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  return Array.from({ length: qtd }, () => {
    const x = (rnd() * 100).toFixed(2);
    const y = (rnd() * 400).toFixed(2); // 400vh para cobrir o parallax
    return `${x}vw ${y}vh 0 ${cor}`;
  }).join(",");
}

const ESTRELAS_LONGE = gerarEstrelas(260, 7, "rgb(255 255 255 / 0.45)");
const ESTRELAS_MEIO = gerarEstrelas(130, 21, "rgb(200 220 255 / 0.7)");
const ESTRELAS_PERTO = gerarEstrelas(45, 99, "rgb(255 255 255 / 0.95)");

// Quanto cada camada se move em relação à rolagem (px por px) e ao mouse (px).
const CAMADAS = [
  { id: "neb-a", scroll: 0.05, mouse: 10 },
  { id: "neb-b", scroll: 0.1, mouse: 18 },
  { id: "neb-c", scroll: 0.16, mouse: 26 },
  { id: "est-longe", scroll: 0.12, mouse: 6 },
  { id: "est-meio", scroll: 0.25, mouse: 14 },
  { id: "est-perto", scroll: 0.45, mouse: 28 },
] as const;

export default function Nebula() {
  const raiz = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = raiz.current;
    if (!el) return;
    const camadas = CAMADAS.map((c) => ({
      ...c,
      no: el.querySelector<HTMLElement>(`[data-camada="${c.id}"]`)!,
    }));

    let alvoX = 0;
    let alvoY = 0;
    let atualX = 0;
    let atualY = 0;
    let rolagem = 0;
    let rodando = false;

    const desenhar = () => {
      // Suaviza o movimento do mouse
      atualX += (alvoX - atualX) * 0.06;
      atualY += (alvoY - atualY) * 0.06;
      for (const c of camadas) {
        const x = atualX * c.mouse;
        const y = -rolagem * c.scroll + atualY * c.mouse;
        c.no.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      const parado =
        Math.abs(alvoX - atualX) < 0.001 && Math.abs(alvoY - atualY) < 0.001;
      if (parado) rodando = false;
      else requestAnimationFrame(desenhar);
    };

    const acordar = () => {
      if (!rodando) {
        rodando = true;
        requestAnimationFrame(desenhar);
      }
    };

    const aoRolar = () => {
      rolagem = window.scrollY;
      acordar();
    };
    const aoMover = (e: PointerEvent) => {
      alvoX = e.clientX / window.innerWidth - 0.5;
      alvoY = e.clientY / window.innerHeight - 0.5;
      acordar();
    };

    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("pointermove", aoMover, { passive: true });
    return () => {
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("pointermove", aoMover);
    };
  }, []);

  return (
    <div
      ref={raiz}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Nebulosas */}
      <div
        data-camada="neb-a"
        className="nebula-blob"
        style={{
          top: "-15%",
          left: "-10%",
          width: "70vw",
          height: "70vw",
          background:
            "radial-gradient(circle, rgb(139 92 246 / 0.45), transparent 65%)",
        }}
      />
      <div
        data-camada="neb-b"
        className="nebula-blob"
        style={{
          top: "10%",
          right: "-15%",
          width: "60vw",
          height: "60vw",
          background:
            "radial-gradient(circle, rgb(34 211 238 / 0.30), transparent 65%)",
        }}
      />
      <div
        data-camada="neb-c"
        className="nebula-blob"
        style={{
          top: "75%",
          left: "20%",
          width: "65vw",
          height: "65vw",
          background:
            "radial-gradient(circle, rgb(236 72 153 / 0.28), transparent 65%)",
        }}
      />

      {/* Estrelas em 3 profundidades */}
      <div data-camada="est-longe" className="estrelas" style={{ boxShadow: ESTRELAS_LONGE }} />
      <div data-camada="est-meio" className="estrelas estrelas-m" style={{ boxShadow: ESTRELAS_MEIO }} />
      <div data-camada="est-perto" className="estrelas estrelas-g" style={{ boxShadow: ESTRELAS_PERTO }} />

      {/* Escurece as bordas para dar profundidade */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgb(7 7 12 / 0.7) 100%)",
        }}
      />
    </div>
  );
}
