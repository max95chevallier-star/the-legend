"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const TELEPHONE = "(max-width: 767px) and (orientation: portrait)";
const BOUGE = "(prefers-reduced-motion: no-preference)";

// Film de l'accueil, en boucle et sans son : une image fixe s'affiche tout de
// suite, le film la remplace. Si l'appareil demande moins d'animations, aucun
// film n'est téléchargé et l'image fixe (phare allumé) reste.
export default function FilmAccueil() {
  const film = useRef<HTMLVideoElement>(null);
  const [demarre, setDemarre] = useState(false);
  const [arrete, setArrete] = useState(false); // choix du visiteur

  useEffect(() => {
    const v = film.current;
    if (!v || !window.matchMedia(BOUGE).matches) return;
    v.muted = true; // exigé par les navigateurs pour démarrer seul
    if (arrete) {
      v.pause();
      return;
    }
    // en pause dès que la suite de la page a recouvert le film
    const suivre = () => {
      if (scrollY > innerHeight * 0.95) v.pause();
      else if (v.paused) void v.play().catch(() => {});
    };
    suivre();
    addEventListener("scroll", suivre, { passive: true });
    return () => removeEventListener("scroll", suivre);
  }, [arrete]);

  return (
    <>
      <div aria-hidden="true" className="film">
        <picture>
          <source media={`${TELEPHONE} and ${BOUGE}`} srcSet="/accueil/debut-haut.webp" />
          <source media={BOUGE} srcSet="/accueil/debut-large.webp" />
          <source media={TELEPHONE} srcSet="/accueil/fixe-haut.webp" />
          <img src="/accueil/fixe-large.webp" alt="" width={1920} height={1080} fetchPriority="high" />
        </picture>
        <video ref={film} muted loop playsInline autoPlay preload="auto" tabIndex={-1} onPlaying={() => setDemarre(true)}>
          <source media={`${TELEPHONE} and ${BOUGE}`} src="/accueil/film-haut-av1.mp4" type='video/mp4; codecs="av01.0.05M.08"' />
          <source media={`${TELEPHONE} and ${BOUGE}`} src="/accueil/film-haut.mp4" type="video/mp4" />
          <source media={BOUGE} src="/accueil/film-large-av1.mp4" type='video/mp4; codecs="av01.0.08M.08"' />
          <source media={BOUGE} src="/accueil/film-large.mp4" type="video/mp4" />
        </video>
      </div>
      {demarre && (
        <button
          type="button"
          onClick={() => setArrete(!arrete)}
          aria-label={arrete ? "Relancer le film" : "Mettre le film en pause"}
          className="film-pause"
        >
          {arrete ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
        </button>
      )}
    </>
  );
}
