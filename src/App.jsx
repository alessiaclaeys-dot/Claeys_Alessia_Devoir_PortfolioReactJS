import { useEffect } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import GithubModal from "./components/GithubModal";
import Accueil from "./pages/Accueil";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
import Mentions from "./pages/Mentions";

// Une seule liste pour les routes et les deux menus.
const liens = [
  {
    url: "/",
    label: "Accueil",
    page: Accueil,
    description:
      "John Doe, développeur web full stack à Lyon. Présentation et compétences.",
  },
  {
    url: "/services",
    label: "Services",
    page: Services,
    description:
      "UX design, développement web et référencement naturel à Lyon.",
  },
  {
    url: "/portfolio",
    label: "Portfolio",
    page: Portfolio,
    description: "Découvrez six réalisations web de John Doe.",
  },
  {
    url: "/contact",
    label: "Contact",
    page: Contact,
    description: "Coordonnées et formulaire de contact de John Doe à Lyon.",
  },
  {
    url: "/mentions-legales",
    label: "Mentions légales",
    page: Mentions,
    description: "Éditeur, hébergement et crédits du portfolio.",
  },
];
export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    const page = liens.find((l) => l.url === pathname);
    if (!page) return;
    document.title = page.label + " | John Doe – Développeur web";
    document.querySelector('meta[name="description"]').content =
      page.description;
    // La directive noindex reste commune à toutes les pages dans index.html.
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <Header liens={liens} />
      <Routes>
        {liens.map(({ url, page: Page }) => (
          <Route key={url} path={url} element={<Page />} />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer liens={liens} />
      <GithubModal />
    </>
  );
}
