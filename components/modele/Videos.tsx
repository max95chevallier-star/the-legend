import { Play } from "lucide-react";
import type { Video } from "../../lib/types";

// Vidéos YouTube d'un modèle. Un clic ouvre YouTube dans un nouvel onglet :
// rien d'autre n'est chargé depuis YouTube que l'image de la vignette.
export default function Videos({ videos }: { videos: Video[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {videos.map((v) => (
        <li key={v.youtube}>
          <a href={`https://www.youtube.com/watch?v=${v.youtube}`} target="_blank" rel="noopener noreferrer" className="group block">
            <span className="relative block aspect-video overflow-hidden bg-surface">
              {/* hors du site : l'image vient de YouTube */}
              <img
                src={`https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg`}
                alt=""
                width={480}
                height={360}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 ease-doux group-hover:scale-[1.04]"
              />
              <span className="absolute bottom-0 left-0 grid size-12 place-items-center bg-texte text-fond">
                <Play size={18} fill="currentColor" aria-hidden="true" />
              </span>
              {v.duration && <span className="chiffres absolute right-0 bottom-0 bg-texte px-2 py-1 text-xs text-fond">{v.duration}</span>}
            </span>
            {v.about && <span className="mt-3 block text-sm text-discret">{v.about}</span>}
            <span className={`block leading-snug font-semibold underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-texte ${v.about ? "mt-1" : "mt-3"}`}>{v.title}</span>
            <span className="mt-1 block text-sm text-discret">
              {v.channel}
              <span className="sr-only">, sur YouTube, nouvel onglet</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
