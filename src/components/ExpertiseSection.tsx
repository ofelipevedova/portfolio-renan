import "./expertise.css";

const expertise = [
  {
    title: "Discovery",
    description:
      "Investigo o contexto com usuários, dados e stakeholders para entender o problema, validar hipóteses e orientar decisões de produto.",
    icon: "discovery",
  },
  {
    title: "Design systems",
    description:
      "Crio componentes, padrões e documentação que dão consistência aos produtos e aproximam design e engenharia.",
    icon: "system",
  },
  {
    title: "Mobile-first products",
    description:
      "Desenho experiências para iOS, Android e web responsiva, do primeiro fluxo à evolução de produtos existentes.",
    icon: "mobile",
  },
  {
    title: "AI Products",
    description:
      "Exploro IA aplicada a problemas reais, com interfaces que equilibram automação, contexto e revisão humana.",
    icon: "ai",
  },
] as const;

function ExpertiseIcon({ name }: { name: (typeof expertise)[number]["icon"] }) {
  const shared = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (name === "discovery") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...shared}>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m15.2 15.2 5 5" />
      </svg>
    );
  }

  if (name === "system") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...shared}>
        <rect x="4" y="4" width="6" height="6" rx="1" />
        <rect x="14" y="4" width="6" height="6" rx="1" />
        <rect x="4" y="14" width="6" height="6" rx="1" />
        <rect x="14" y="14" width="6" height="6" rx="1" />
      </svg>
    );
  }

  if (name === "mobile") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...shared}>
        <rect x="6.5" y="2.5" width="11" height="19" rx="2" />
        <path d="M10 5.5h4M11 18.5h2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...shared}>
      <path d="m12 2 1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2Z" />
      <path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" />
    </svg>
  );
}

export function ExpertiseSection() {
  return (
    <section className="expertise-section" id="expertise" aria-labelledby="expertise-heading">
      <div className="expertise-inner">
        <h2 id="expertise-heading">Expertise</h2>
        <ul className="expertise-grid">
          {expertise.map((item) => (
            <li className="expertise-item" key={item.title}>
              <ExpertiseIcon name={item.icon} />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
