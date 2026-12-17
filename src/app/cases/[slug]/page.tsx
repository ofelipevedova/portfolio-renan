import type { Metadata } from "next";
import type { ReactElement } from "react";
import { notFound } from "next/navigation";

import { GenericCasePage } from "@/components/case-pages/GenericCasePage";
import { MacleErpCasePage } from "@/components/case-pages/MacleErpCasePage";
import { PortalAnaliseDocumentosCasePage } from "@/components/case-pages/PortalAnaliseDocumentosCasePage";
import { PortalValidadorDocumentosCasePage } from "@/components/case-pages/PortalValidadorDocumentosCasePage";
import { cases } from "@/data/cases";
import { portalAnaliseDocumentosCasePage } from "@/data/case-pages/portal-analise-documentos-por-ai";
import { portalValidadorDocumentosCasePage } from "@/data/case-pages/portal-validador-de-documentos";
import { macleErpCasePage } from "@/data/case-pages/macle-erp";

const detailedCasePages = [
  macleErpCasePage,
  portalAnaliseDocumentosCasePage,
  portalValidadorDocumentosCasePage,
] as const;

const detailedCasePageBySlug = new Map(
  detailedCasePages.map((page) => [page.slug, page] as const),
);

const detailedCasePageRenderers = new Map<string, () => ReactElement>([
  [macleErpCasePage.slug, () => <MacleErpCasePage />],
  [portalAnaliseDocumentosCasePage.slug, () => <PortalAnaliseDocumentosCasePage />],
  [portalValidadorDocumentosCasePage.slug, () => <PortalValidadorDocumentosCasePage />],
]);

function getDetailedCasePage(slug: string) {
  return detailedCasePageBySlug.get(slug) ?? null;
}

type CasePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return cases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: CasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const detailedCasePage = getDetailedCasePage(slug);

  if (detailedCasePage) {
    return {
      title: detailedCasePage.metaTitle,
      description: detailedCasePage.metaDescription,
    };
  }

  const item = cases.find((caseItem) => caseItem.slug === slug);

  if (!item) {
    return {
      title: "Case não encontrado",
    };
  }

  return {
    title: item.title,
    description: item.summary,
  };
}

export default async function CasePage({ params }: CasePageProps) {
  const { slug } = await params;

  const detailedRenderer = detailedCasePageRenderers.get(slug);

  if (detailedRenderer) {
    return detailedRenderer();
  }

  const item = cases.find((caseItem) => caseItem.slug === slug);

  if (!item) {
    notFound();
  }

  return <GenericCasePage item={item} />;
}
