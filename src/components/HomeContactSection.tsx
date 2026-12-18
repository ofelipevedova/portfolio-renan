"use client";

import { site } from "@/data/site";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";

import "./home-contact.css";

const footerLinks = [
  {
    label: "LinkedIn",
    href: "https://br.linkedin.com/in/renanfelipevedova-ux-designer",
  },
  {
    label: "VulpiStudio",
    href: "https://vulpistudio.com",
  },
] as const;

export function HomeContactSection() {
  const { copied, copy } = useCopyToClipboard(2500);

  return (
    <>
      <section className="home-contact-section" id="contato" aria-labelledby="home-contact-heading">
        <div className="home-contact-content">
          <p className="home-contact-eyebrow">Tem um projeto em mente?</p>
          <button
            type="button"
            className="home-contact-button"
            onClick={() => copy(site.contactEmail)}
            aria-label={`Vamos conversar. Copiar ${site.contactEmail}`}
          >
            <span id="home-contact-heading" className="home-contact-title">
              <span>Vamos</span>
              <span>conversar<span className="home-contact-period">.</span></span>
            </span>
            <svg className="home-contact-arrow" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <path d="M12 52 52 12M21 12h31v31" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div className="home-contact-meta">
            <p aria-live="polite" role="status">
              {copied ? "E-mail copiado!" : "Clique para copiar o e-mail"}
            </p>
            <p className="home-contact-email">{site.contactEmail}</p>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        <div className="home-footer-inner">
          <p>© {new Date().getFullYear()} Renan Vedova</p>
          <nav aria-label="Links do rodapé">
            {footerLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}<span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}
