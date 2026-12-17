import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import Script from "next/script";

import { AboutSection } from "@/components/AboutSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { HomeContactSection } from "@/components/HomeContactSection";
import { WorkProcessSection } from "@/components/WorkProcessSection";
import { protectedCases } from "@/data/protected-cases";
import { site } from "@/data/site";
import { publicPath } from "@/lib/site-path";

export const metadata: Metadata = {
  title: "Início",
  description: site.description,
};

export default function HomePage() {
  const preview = readFileSync(join(process.cwd(), "Inspiracoes/home-portfolio-preview.html"), "utf8");
  const css = preview.match(/<style>([\s\S]*?)<\/style>/)?.[1] ?? "";
  const homeTypography = `
    body { font-family: var(--font-body), sans-serif; letter-spacing: .02em; }
    header a, .location-pin, .title { font-family: var(--font-heading), sans-serif; letter-spacing: .025em; }
    .card-protected { cursor: default; }
    .card-protected .protected-label { display: inline-block; margin-left: 14px; color: #999; font: 600 11px/1.4 var(--font-body), sans-serif; letter-spacing: .04em; vertical-align: middle; }
  `;
  const script = preview.match(/<script>([\s\S]*?)<\/script>/)?.[1] ?? "";
  const html = (preview.match(/<body>([\s\S]*?)<script>/)?.[1] ?? "")
    .replace('href="./home-portfolio-preview.html"', `href="${publicPath("/")}"`)
    .replace(/href="https:\/\/www\.renanvedova\.work\/cases\/([^/]+)\/"/g, (_, slug: string) =>
      `href="${publicPath(`/cases/${slug}/`)}"`,
    )
    .replace(/href="https:\/\/www\.renanvedova\.work\/files\/curriculo\/[^\"]+"/, `href="${publicPath("/files/curriculo/renan-f-vedvova-currículo.pdf")}"`)
    .replace('src="https://www.renanvedova.work/assets/cases/covers/erp-macle.png"', `src="${publicPath("/assets/cases/covers/erp-macle.png")}"`);
  const protectedCards = protectedCases.map((item) => {
    const title = [...item.title].map((letter) =>
      letter === " " ? " " : `<span>${letter}</span>`,
    ).join("");

    return `<article class="card card-protected" aria-label="${item.title}, case protegido"><div class="cover"><img src="${publicPath(item.cover)}" alt="" loading="lazy"></div><div class="title" aria-hidden="true">${title}<small class="protected-label">Case protegido</small></div></article>`;
  }).join("");
  const homeHtml = html.replace(
    /(<section class="rail"[\s\S]*?<\/a>)/,
    (firstCase) => firstCase + protectedCards,
  );

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css + homeTypography }} />
      <div dangerouslySetInnerHTML={{ __html: homeHtml }} />
      <ExperienceSection />
      <ExpertiseSection />
      <AboutSection />
      <WorkProcessSection />
      <HomeContactSection />
      <Script id="portfolio-home-interactions" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: script }} />
    </>
  );
}
