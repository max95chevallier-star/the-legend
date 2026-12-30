// Logo d'une marque, tel quel. Sans logo sous licence libre : son nom,
// dans la police du site (jamais une imitation du lettrage du constructeur).
export default function LogoMarque({ nom, logo, className = "" }: { nom: string; logo?: string; className?: string }) {
  return logo ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={logo} alt="" className={`object-contain ${className}`} loading="lazy" decoding="async" draggable={false} />
  ) : (
    <span aria-hidden="true" className={`titre flex items-center justify-center text-center text-[11px] leading-none tracking-normal ${className}`}>
      {nom}
    </span>
  );
}
