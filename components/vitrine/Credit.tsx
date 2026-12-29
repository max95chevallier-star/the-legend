import type { Image } from "../../lib/types";

// Auteur, licence et modifications d'une photo : obligatoires et toujours visibles.
export default function Credit({ image, className = "" }: { image: Image; className?: string }) {
  const a = "underline underline-offset-2 hover:text-texte";
  return (
    <p className={`text-xs text-discret ${className}`}>
      Photo{"\u00a0"}: <a href={image.pageUrl} className={a}>{image.author}</a>,{" "}
      {image.licenseUrl ? <a href={image.licenseUrl} className={a}>{image.license}</a> : image.license}
      {image.edits && `, ${image.edits}`}
    </p>
  );
}
