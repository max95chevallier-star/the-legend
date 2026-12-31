import type { Source } from "../lib/types";

// Liste de sources, une fois chaque adresse.
export default function ListeSources({ sources }: { sources: Source[] }) {
  const uniques = sources.filter((s, i) => sources.findIndex((t) => t.url === s.url) === i);
  return (
    <ul className="mt-2 grid gap-x-10 gap-y-2 text-[15px] md:grid-cols-2">
      {uniques.map((s) => (
        <li key={s.url}>
          <a href={s.url} className="underline decoration-contour underline-offset-4 hover:decoration-texte">
            {s.title}
          </a>{" "}
          <span className="text-discret">{s.publisher}</span>
        </li>
      ))}
    </ul>
  );
}
