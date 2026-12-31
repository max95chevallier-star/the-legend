import Link from "next/link";
import { liens } from "../lib/liens";

// Bas de page : les sources vivent toutes dans « À propos », ici un simple renvoi.
export default function LienSources({ groupe, className = "" }: { groupe: string; className?: string }) {
  return (
    <p className={`text-sm text-discret ${className}`}>
      <Link href={liens.sources(groupe)} prefetch={false} className="inline-flex min-h-11 items-center underline decoration-contour underline-offset-4 hover:text-texte hover:decoration-texte">
        Voir les sources de cette page
      </Link>
    </p>
  );
}
