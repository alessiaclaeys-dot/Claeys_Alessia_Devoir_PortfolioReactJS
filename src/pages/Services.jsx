import "../styles/services.css";
import Galerie from "../components/Galerie";
import { services } from "../data";
export default function Services() {
  return (
    <Galerie
      titre="Mon offre de services"
      intro="Voici les prestations sur lesquelles je peux intervenir"
      elements={services}
    />
  );
}
