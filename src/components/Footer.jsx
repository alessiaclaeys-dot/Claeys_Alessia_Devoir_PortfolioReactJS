import { Link } from "react-router-dom";
import { projets } from "../data";
export default function Footer({ liens }) {
  return (
    <footer className="bg-dark text-white py-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <h2 className="h4">John Doe</h2>
            <address className="mb-3">
              40 rue Laure Diebold
              <br />
              69009 Lyon, France
              <br />
              10 20 30 40 50
              <br />
              <a href="mailto:john.doe@gmail.com">john.doe@gmail.com</a>
            </address>
            <div className="social d-flex gap-2">
              <a
                href="https://github.com/github-john-doe"
                target="_blank"
                rel="nofollow noopener noreferrer"
                aria-label="Voir mon profil GitHub"
              >
                <i className="bi bi-github"></i>
              </a>
              <a
                href="https://twitter.com/"
                target="_blank"
                rel="nofollow noopener noreferrer"
                aria-label="Twitter"
              >
                <i className="bi bi-twitter"></i>
              </a>
              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="nofollow noopener noreferrer"
                aria-label="LinkedIn"
              >
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>

          <div className="col-md-4">
            <h2 className="h4">Liens utiles</h2>
            <ul className="list-unstyled mb-0">
              {liens.map(({ url, label }) => (
                <li key={url}>
                  <Link to={url}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-md-4">
            <h2 className="h4">Mes dernières réalisations</h2>
            <ul className="list-unstyled mb-0">
              {projets.map((p) => (
                <li key={p.titre}>
                  <Link to="/portfolio">{p.titre}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
