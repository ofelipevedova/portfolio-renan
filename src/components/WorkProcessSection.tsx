"use client";

import { useEffect, useRef, useState } from "react";

import "./work-process.css";

const routePath = "M8 64 H175 C219 64 235 64 251 64 C275 64 268 21 293 21 C317 21 316 69 334 69 C354 69 352 36 374 36 C400 36 396 89 426 89 C463 89 466 33 505 33 C546 33 539 95 579 95 C613 95 620 47 653 47 C684 47 681 75 709 75 C739 75 748 52 775 52 H934 C990 52 1011 58 1092 58";

const steps = [
  {
    number: "01",
    title: "Compreender",
    description:
      "Investigo o contexto com usuários e stakeholders. Entrevistas, observação e dados ajudam a entender o problema antes de desenhar a solução.",
  },
  {
    number: "02",
    title: "Definir",
    description:
      "Transformo os achados em hipóteses, jornadas e fluxos. Alinho prioridades e critérios de sucesso com Produto e Engenharia.",
  },
  {
    number: "03",
    title: "Desenhar",
    description:
      "Prototipo, testo e desenho interfaces. Componentes e design systems ajudam a manter consistência e dar escala ao produto.",
  },
  {
    number: "04",
    title: "Evoluir",
    description:
      "Faço o handoff, acompanho a implementação e reviso o resultado com o time. O uso e o feedback orientam as próximas decisões.",
  },
] as const;

export function WorkProcessSection() {
  const routeRef = useRef<HTMLDivElement>(null);
  const [routeVisible, setRouteVisible] = useState(false);

  useEffect(() => {
    const route = routeRef.current;
    if (!route) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRouteVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(route);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="work-process-section" id="como-trabalho" aria-labelledby="work-process-heading">
      <div className="work-process-inner">
        <div className="work-process-ideal">
          <h2 id="work-process-heading">Como trabalho, <span>no mundo ideal</span></h2>
          <ol className="work-process-steps">
            {steps.map((step) => (
              <li className="work-process-step" key={step.number}>
                <span className="work-process-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="work-process-real">
          <h2>Como trabalho, <span>no mundo real</span></h2>
          <div className={`work-process-route${routeVisible ? " is-visible" : ""}`} ref={routeRef} aria-hidden="true">
            <svg viewBox="0 0 1100 130" preserveAspectRatio="none">
              <path className="work-process-route-base" d={routePath} pathLength="100" />
              <path className="work-process-route-end" d="M934 52 C990 52 1011 58 1092 58" />
              <circle cx="8" cy="64" r="5" className="work-process-route-start" />
              <circle cx="1092" cy="58" r="6" className="work-process-route-finish" />
            </svg>
            <div className="work-process-route-labels">
              <span>Início do projeto</span>
              <span>Produto em uso</span>
            </div>
          </div>
          <div className="work-process-real-copy">
            <p>
              Na prática, prioridades mudam e nem toda etapa acontece na ordem
              prevista. Adapto a profundidade da pesquisa e do desenho ao tempo
              disponível, sem perder a pergunta central: qual problema estamos
              resolvendo?
            </p>
            <p>
              Prefiro tornar as ideias visíveis cedo, com fluxos e protótipos
              que o time possa testar. Trabalho perto de Produto, Engenharia e
              stakeholders para ajustar decisões durante a implementação e
              depois da primeira entrega.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
