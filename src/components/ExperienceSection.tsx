import { experiences } from "@/data/experience";
import "./experience.css";

export function ExperienceSection() {
  return (
    <section className="experience-section" id="experiencia" aria-labelledby="experience-heading">
      <div className="experience-inner">
        <h2 id="experience-heading">Experiência</h2>
        <ol className="experience-list">
          {experiences.map((item) => (
            <li className="experience-item" key={item.company}>
              <span className={`experience-marker${item.marker ? ` is-${item.marker}` : ""}`} aria-hidden="true" />
              <div className="experience-content">
                <p className="experience-period">
                  {item.period}
                  {item.company === "MJV Technology & Innovation" ? (
                    <span className="experience-now">O momento</span>
                  ) : null}
                </p>
                <h3>
                  {item.company}
                  {item.contract ? <span className="experience-contract">Contrato</span> : null}
                </h3>
                <p className="experience-role">{item.role}</p>
                <p className="experience-description">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
