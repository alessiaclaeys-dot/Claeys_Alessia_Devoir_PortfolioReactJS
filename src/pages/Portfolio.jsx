import "../styles/portfolio.css";
import Galerie from "../components/Galerie";
import { projets } from "../data";
export default function Portfolio() {
  return (
    <Galerie
      titre="Portfolio"
      intro="Voici quelques-unes de mes réalisations."
      elements={projets}
    />
  );
}
