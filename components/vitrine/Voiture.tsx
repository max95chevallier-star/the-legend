import type { Image } from "../../lib/types";

export const TAILLES = [640, 1280, 1920];
const jeu = (src: string, format: string, max: number) =>
  TAILLES.filter((t) => t <= max).map((t) => `${src}-${t}.${format} ${t}w`).join(", ");

// Voiture détourée, dans les tailles préparées par scripts/images.mjs.
// image.src est l'adresse sans la taille ni l'extension.
export default function Voiture({ image, priorite = false, sizes = "(min-width: 900px) 74vw, 96vw", decoratif = false }: { image: Image; priorite?: boolean; sizes?: string; decoratif?: boolean }) {
  return (
    <picture>
      <source type="image/avif" srcSet={jeu(image.src, "avif", image.width)} sizes={sizes} />
      <source type="image/webp" srcSet={jeu(image.src, "webp", image.width)} sizes={sizes} />
      <img
        src={`${image.src}-1280.webp`}
        alt={decoratif ? "" : image.alt}
        width={image.width}
        height={image.height}
        loading={priorite ? "eager" : "lazy"}
        fetchPriority={priorite ? "high" : undefined}
        decoding="async"
        className="block h-auto w-full"
      />
    </picture>
  );
}
