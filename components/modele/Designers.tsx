import Link from "next/link";
import { Fragment } from "react";
import { liens } from "../../lib/liens";
import type { Designer, Model } from "../../lib/types";

// Noms des designers : un clic ouvre leur chapitre dans la fiche du modèle.
export function NomsDesigners({ modele, designers, intro = "Dessinée par" }: { modele: Model; designers: Designer[]; intro?: string }) {
  if (designers.length === 0) return <span className="text-discret">Designer non renseigné</span>;
  return (
    <>
      {intro}{" "}
      {designers.map((d, i) => (
        <Fragment key={d.slug}>
          {i > 0 && (i === designers.length - 1 ? " et " : ", ")}
          <Link href={liens.designer(modele.brand, modele.slug, d.slug)} className="font-medium underline decoration-contour underline-offset-4 hover:decoration-texte">
            {d.name}
          </Link>
        </Fragment>
      ))}
    </>
  );
}

// Le petit chapitre consacré à chaque designer, dans la fiche du modèle.
export function ChapitreDesigners({ designers }: { designers: Designer[] }) {
  return (
    <div className="grid gap-12">
      {designers.map((d) => (
        <article key={d.slug} id={d.slug} className="grid scroll-mt-10 gap-4 md:grid-cols-[1fr_1.4fr] md:gap-12">
          <h3 className="titre-gamme text-4xl md:text-5xl">{d.name}</h3>
          <div>
            <p className="max-w-[60ch] text-lg leading-relaxed">{d.bio}</p>
            <p className="mt-4 text-sm text-discret">
              Source{d.sources.length > 1 && "s"}
              {"\u00a0"}:{" "}
              {d.sources.map((s, i) => (
                <Fragment key={s.id}>
                  {i > 0 && " ; "}
                  <a href={s.url} className="underline underline-offset-2 hover:text-texte">
                    {s.title}, {s.publisher}
                  </a>
                </Fragment>
              ))}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
