import type { CSSProperties } from "react";
import type { Image, Point } from "../../lib/types";
import Voiture from "./Voiture";

// La voiture posée sur le sol brillant : son ombre, son reflet, puis elle.
// Une photo de trois quarts ne se reflète pas en la retournant d'un bloc : la
// roue arrière, plus haute dans l'image, décollerait. On retourne donc chaque
// côté autour de la ligne qui relie ses roues (image.wheels).
export default function VoitureAuSol({ image, priorite = false, sizes }: { image: Image; priorite?: boolean; sizes?: string }) {
  const { width: l, height: h } = image;
  const [avant, arriere, avantLoin] = image.wheels ?? [[20, 99], [80, 99]];

  const cote = (vers: Point, bords: [number, number]): CSSProperties => {
    const pente = ((vers[1] - avant[1]) * h) / ((vers[0] - avant[0]) * l);
    const angle = Math.atan(pente);
    // fondu parallèle à la ligne des roues
    const longueur = l * Math.abs(Math.sin(angle)) + h * Math.cos(angle);
    const depart = 50 + (((avant[0] / 100 - 0.5) * l * Math.sin(angle) - (avant[1] / 100 - 0.5) * h * Math.cos(angle)) / longueur) * 100;
    const fondu = `linear-gradient(${((angle * 180) / Math.PI).toFixed(2)}deg, #000 ${depart.toFixed(1)}%, transparent ${(depart + (62 * h) / longueur).toFixed(1)}%)`;
    return {
      transformOrigin: `${avant[0]}% ${avant[1]}%`,
      transform: `skewY(${((Math.atan(2 * pente) * 180) / Math.PI).toFixed(2)}deg) scaleY(-1)`,
      clipPath: `inset(0 ${100 - bords[1]}% 0 ${bords[0]}%)`,
      maskImage: fondu,
      WebkitMaskImage: fondu,
    };
  };
  const versLa = (p: Point): [number, number] => (p[0] < avant[0] ? [0, avant[0]] : [avant[0], 100]);
  const reflets = avantLoin ? [cote(arriere, versLa(arriere)), cote(avantLoin, versLa(avantLoin))] : [cote(arriere, [0, 100])];

  // empreinte au sol : les quatre roues, la dernière déduite des trois autres
  const y = (p: number) => (p / 100) * h;
  const x = (p: number) => (p / 100) * l;
  const loin: Point = avantLoin ?? [avant[0], avant[1] - 7];
  const quatrieme: Point = [arriere[0] + loin[0] - avant[0], arriere[1] + loin[1] - avant[1]];
  const empreinte = [avant, arriere, quatrieme, loin].map((p) => `${x(p[0])},${y(p[1])}`).join(" ");

  return (
    <>
      <svg viewBox={`0 0 ${l} ${h}`} aria-hidden="true" className="vitrine-ombre">
        <polygon points={empreinte} strokeLinejoin="round" strokeWidth={l * 0.05} />
      </svg>
      <div className="vitrine-reflet" aria-hidden="true">
        {reflets.map((style, i) => (
          <div key={i} style={style}>
            <Voiture image={image} sizes={sizes} decoratif />
          </div>
        ))}
      </div>
      <svg viewBox={`0 0 ${l} ${h}`} aria-hidden="true" className="vitrine-ombre vitrine-contact">
        {[avant, arriere].map((p) => (
          <ellipse key={p[0]} cx={x(p[0])} cy={y(p[1]) - h * 0.012} rx={l * 0.055} ry={h * 0.022} />
        ))}
      </svg>
      <div className="relative">
        <Voiture image={image} priorite={priorite} sizes={sizes} />
      </div>
    </>
  );
}
