"use client";

// Rangée de filtres à choix unique. « null » = tout afficher.
// tous = libellé du premier bouton ; absent, il n'y a que les options (tri).
export default function Filtres<T extends string>({
  label,
  options,
  choix,
  onChoix,
  tous = "Tous",
}: {
  label: string;
  options: { cle: T; label: string }[];
  choix: T | null;
  onChoix: (c: T | null) => void;
  tous?: string | null;
}) {
  const bouton = (cle: T | null, texte: string) => {
    const actif = choix === cle;
    return (
      <button
        key={cle ?? "tous"}
        type="button"
        aria-pressed={actif}
        onClick={() => onChoix(cle)}
        className={`min-h-11 cursor-pointer border px-4 text-sm transition-colors ${
          actif ? "border-texte bg-texte text-fond" : "border-contour hover:border-texte"
        }`}
      >
        {texte}
      </button>
    );
  };
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {tous && bouton(null, tous)}
      {options.map((o) => bouton(o.cle, o.label))}
    </div>
  );
}
