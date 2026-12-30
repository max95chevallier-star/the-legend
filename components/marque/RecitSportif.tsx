import { ArrowUpRight } from "lucide-react";
import { periode } from "../../lib/format";
import type { Chapter } from "../../lib/types";

// Le sport se raconte : un texte continu, scandé par de grands titres.
export default function RecitSportif({ chapitres }: { chapitres: Chapter[] }) {
  return (
    <div className="grid gap-16 md:gap-24">
      {chapitres.map((c, i) => (
        <section key={c.id} aria-labelledby={`sport-${c.id}`} className="md:grid md:grid-cols-[5fr_7fr] md:gap-12">
          <div>
            <h2 id={`sport-${c.id}`} className="titre text-3xl text-balance md:text-5xl">
              {c.title}
            </h2>
            {c.from && <p className="chiffres mt-4 text-discret">{periode(c.from, c.to)}</p>}
          </div>
          <div className="mt-6 max-w-[62ch] text-lg leading-relaxed md:mt-0">
            {c.paragraphs.map((p, n) => (
              <p key={n} className={n === 0 ? (i === 0 ? "text-xl leading-relaxed md:text-2xl md:leading-relaxed" : "") : "mt-5"}>
                {p}
              </p>
            ))}
            {c.links && (
              <div className="mt-10 border-t border-texte pt-4">
                <h3 className="font-semibold">Sur Archives sport auto</h3>
                <ul className="mt-2">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} className="inline-flex min-h-11 items-center gap-2 underline decoration-contour underline-offset-4 hover:decoration-texte">
                        {l.label}
                        <ArrowUpRight size={18} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
