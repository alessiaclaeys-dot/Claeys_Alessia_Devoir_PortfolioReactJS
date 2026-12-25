import "../styles/mentions.css";
﻿export default function Mentions() {
  return (
    <main className="mentions container flex-grow-1 py-5">
      <h1 className="text-center fw-bold mb-0">Mentions légales</h1>
      <hr className="titre-trait" />

      <div className="accordion" id="mentions">
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#editeur"
              aria-expanded="true"
              aria-controls="editeur"
            >
              Éditeur du site
            </button>
          </h2>
          <div
            id="editeur"
            className="accordion-collapse collapse show"
            data-bs-parent="#mentions"
          >
            <div className="accordion-body">
              <h3 className="h4">John Doe</h3>
              <address className="mb-3">
                <i className="bi bi-map"></i> 40 rue Laure Diebold
                <br />
                <i className="bi bi-geo-alt"></i> 69009 Lyon, France
                <br />
                <i className="bi bi-phone"></i> 10 20 30 40 50
                <br />
                <i className="bi bi-envelope-at"></i> john.doe@gmail.com
              </address>
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#hebergeur"
              aria-expanded="false"
              aria-controls="hebergeur"
            >
              Hébergeur
            </button>
          </h2>
          <div
            id="hebergeur"
            className="accordion-collapse collapse"
            data-bs-parent="#mentions"
          >
            <div className="accordion-body">
              <h3 className="fw-bold">alwaysdata</h3>
              <p>91 Rue du Faubourg Saint-Honoré, 75008 Paris</p>
              <p>
                <i className="bi bi-globe me-1"></i>
                <a
                  href="https://www.alwaysdata.com"
                  target="_blank"
                  rel="noopener"
                >
                  www.alwaysdata.com
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#credits"
              aria-expanded="false"
              aria-controls="credits"
            >
              Crédits
            </button>
          </h2>
          <div
            id="credits"
            className="accordion-collapse collapse"
            data-bs-parent="#mentions"
          >
            <div className="accordion-body">
              <h3 className="fw-bold">Crédits</h3>
              <p>
                Ce site a été réalisé par John Doe, étudiant au
                <a
                  href="https://www.centre-europeen-formation.fr"
                  target="_blank"
                  rel="noopener"
                >
                  Centre Européen de formation
                </a>
                .
              </p>
              <p className="fst-italic">
                Les images utilisées sur ce site sont libres de droits et ont
                été obtenues sur le site
                <a href="https://pixabay.com" target="_blank" rel="noopener">
                  Pixabay
                </a>
              </p>
              <p className="fst-italic">
                La favicon de ce site a été fournie par
                <a
                  href="https://www.flaticon.com"
                  target="_blank"
                  rel="noopener"
                >
                  John doe Icons erstellt von Freepik - Flaticon
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
