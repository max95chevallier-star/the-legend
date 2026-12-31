"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { liens } from "../lib/liens";

const menu = [
  { href: liens.recherche, label: "Recherche" },
  { href: liens.aPropos, label: "À propos" },
];

export default function EnTete() {
  const page = usePathname() ?? "/";
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="conteneur flex h-16 items-center justify-between gap-6 md:h-20">
        <Link href={liens.accueil} className="titre inline-flex min-h-11 items-center text-xl md:text-2xl">
          LEGENDS
        </Link>
        <nav aria-label="Menu principal">
          <ul className="flex gap-6 md:gap-10">
            {menu.map((l) => {
              const actif = page === l.href || page.startsWith(`${l.href}/`);
              return (
                <li key={l.href}>
                  <Link href={l.href} aria-current={actif ? "page" : undefined} className="group inline-flex min-h-11 flex-col justify-center gap-1 text-[15px]">
                    {l.label}
                    <span
                      className={`block h-px origin-left bg-texte transition-transform duration-300 group-hover:scale-x-100 ${actif ? "scale-x-100" : "scale-x-0"}`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
