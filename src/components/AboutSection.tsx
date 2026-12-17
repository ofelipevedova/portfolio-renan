import Image from "next/image";

import { media } from "@/lib/media";
import { publicPath } from "@/lib/site-path";
import "./about.css";

export function AboutSection() {
  return (
    <section className="about-section" id="sobre" aria-labelledby="about-heading">
      <div className="about-inner">
        <div className="about-photo">
          <Image
            src={publicPath(media.people.renanPortrait)}
            alt="Retrato em preto e branco de Renan Vedova"
            fill
            sizes="(max-width: 850px) calc(100vw - 40px), 390px"
          />
        </div>
        <div className="about-copy">
          <h2 id="about-heading">Então, quem é o Renan?</h2>
          <p>
            Aprendi design de forma autodidata em 2013. Antes de trabalhar com
            produtos digitais, passei por design gráfico, direção de arte,
            vídeo e produção audiovisual. Em 2018, fui a Portugal estudar
            UX/UI na EDIT. Porto.
          </p>
          <p>
            Desde 2020, participo de todo o ciclo de produtos digitais: da
            estratégia à concepção e à evolução contínua. Transformo jornadas
            complexas em fluxos intuitivos e interfaces visualmente cuidadas,
            ajudando empresas a gerar resultados e alcançar seus KPIs anuais.
          </p>
        </div>
      </div>
    </section>
  );
}
