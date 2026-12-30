import Link from "next/link";

// Onglets d'une fiche : chacun est une vraie page, donc un lien partageable.
// surPlace : garde la position de lecture en changeant d'onglet.
// Sur téléphone, la rangée défile au doigt dans son cadre.
export default function Onglets({ label, onglets, actif, surPlace = false }: { label: string; surPlace?: boolean; onglets: { href: string; label: string }[]; actif: string }) {
  return (
    <nav aria-label={label} className="overflow-x-auto border-b border-filet [scrollbar-width:none]">
      <ul className="flex gap-7 md:gap-10">
        {onglets.map((o) => {
          const estActif = o.href === actif;
          return (
            <li key={o.href}>
              <Link
                href={o.href}
                scroll={!surPlace}
                aria-current={estActif ? "page" : undefined}
                className={`flex min-h-12 items-center border-b-[3px] whitespace-nowrap transition-colors focus-visible:-outline-offset-2 ${
                  estActif ? "border-accent font-semibold" : "border-transparent text-discret hover:text-texte"
                }`}
              >
                {o.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
