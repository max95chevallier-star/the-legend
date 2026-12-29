import Bouton from "../components/Bouton";
import PageHeader from "../components/PageHeader";
import { liens } from "../lib/liens";

export default function Accueil() {
  return (
    <>
      <PageHeader titre="Legends">
        <p>75 ans de légendes automobiles. Le site est en construction : l’accueil arrive à la prochaine étape.</p>
      </PageHeader>
      <div className="conteneur">
        <Bouton href={liens.demo} plein>
          Voir la démo des composants
        </Bouton>
      </div>
    </>
  );
}
