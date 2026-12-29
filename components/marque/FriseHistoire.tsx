import { periode } from "../../lib/format";
import type { Chapter } from "../../lib/types";
import ImageCreditee from "../ImageCreditee";

// Histoire en chapitres datés, le long d'un filet vertical.
export default function FriseHistoire({ chapitres }: { chapitres: Chapter[] }) {
  return (
    <ol className="border-l border-contour">
      {chapitres.map((c) => (
        <li key={c.id} className="relative grid gap-3 pb-12 pl-7 last:pb-0 md:grid-cols-[11rem_1fr] md:gap-10 md:pl-10">
          <span aria-hidden="true" className="absolute top-2 -left-[5px] size-[9px] bg-texte" />
          <p className="titre chiffres text-xl">{(c.from && periode(c.from, c.to)) ?? <span className="font-sans text-sm font-normal tracking-normal text-discret">Date à vérifier</span>}</p>
          <div className="max-w-[65ch]">
            <h3 className="text-xl font-semibold">{c.title}</h3>
            {c.paragraphs.map((p, i) => (
              <p key={i} className="mt-3 leading-relaxed">
                {p}
              </p>
            ))}
            {c.image && (
              <div className="mt-6">
                <ImageCreditee image={c.image} />
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
