import Image from "next/image";

import { Reveal } from "@/components/Reveal";
import type { ProtectedCase } from "@/data/protected-cases";
import { publicPath } from "@/lib/site-path";

type ProtectedCaseCardProps = {
  item: ProtectedCase;
  index: number;
};

export function ProtectedCaseCard({ item, index }: ProtectedCaseCardProps) {
  return (
    <Reveal className="h-full">
      <article className="flex h-full flex-col overflow-hidden bg-white text-ink md:h-[500px]">
        <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto md:h-[300px]">
          <Image
            src={publicPath(item.cover)}
            alt={`Capa do case protegido ${item.title}`}
            fill
            quality={88}
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <span className="pill bg-white text-ink">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-5 p-6 md:p-7">
          <div>
            <h3 className="font-display text-2xl leading-none tracking-[-0.04em] text-ink">
              {item.title}
            </h3>
            <p className="mt-4 text-sm leading-7 text-muted">
              Case protegido. Detalhes não disponíveis publicamente.
            </p>
          </div>
          <span className="card-tag mt-auto w-fit">Acesso restrito</span>
        </div>
      </article>
    </Reveal>
  );
}
