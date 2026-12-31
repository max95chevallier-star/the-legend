import type { Image as TypeImage } from "../lib/types";

// Photo avec sa légende : auteur, licence et modifications toujours affichés.
export default function ImageCreditee({ image, priorite = false }: { image: TypeImage; priorite?: boolean }) {
  return (
    <figure>
      {/* eslint-disable-next-line @next/next/no-img-element -- images déjà préparées à la construction */}
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={priorite ? "eager" : "lazy"}
        className="h-auto w-full bg-surface"
      />
      <figcaption className="mt-2 text-xs text-discret">
        {image.alt}. Photo{"\u00a0"}:{" "}
        <a href={image.pageUrl} className="underline underline-offset-2 hover:text-texte">
          {image.author}
        </a>
        , {image.licenseUrl ? <a href={image.licenseUrl} className="underline underline-offset-2 hover:text-texte">{image.license}</a> : image.license}
        {image.edits && `, image modifiée (${image.edits})`}
      </figcaption>
    </figure>
  );
}
