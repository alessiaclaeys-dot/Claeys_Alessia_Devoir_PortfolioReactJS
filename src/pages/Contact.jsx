import "../styles/contact.css";
import { useState } from "react";
export default function Contact() {
  const [valide, setValide] = useState(false);
  // Bootstrap affiche les erreurs après le premier essai. Aucun courriel ne part de cette démo.
  function verifier(event) {
    event.preventDefault();
    const form = event.currentTarget;
    form.classList.add("was-validated");
    setValide(form.checkValidity());
    form.querySelector(":invalid")?.focus();
  }
  return (
    <main className="container py-5">
      <div className="text-center">
        <h1 className="fw-bold">Contact</h1>
        <p className="mb-0">
          Pour me contacter en vue d'un entretien ou d'une future collaboration,
          merci de remplir le formulaire de contact.
        </p>
        <hr className="titre-trait" />
      </div>

      <section className="main-card bg-white shadow rounded p-4">
        <div className="row gx-4 gy-5">
          <div className="col-lg-6">
            <h2 className="section-title fw-bold">Formulaire de contact</h2>

            {valide && (
              <p role="status" className="alert alert-info">
                Formulaire valide. Démonstration uniquement, aucun message
                envoyé.
              </p>
            )}

            <form
              onSubmit={verifier}
              onInput={() => setValide(false)}
              id="formulaire"
              noValidate
            >
              <div className="mb-2">
                <input
                  type="text"
                  className="form-control"
                  id="nom"
                  name="nom"
                  placeholder="Votre nom"
                  aria-label="Votre nom"
                  required
                  minLength="2"
                />
                <div className="invalid-feedback">
                  Merci d'indiquer votre nom (2 caractères minimum).
                </div>
              </div>
              <div className="mb-2">
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  name="email"
                  placeholder="Votre adresse email"
                  aria-label="Votre adresse email"
                  required
                />
                <div className="invalid-feedback">
                  Merci d'indiquer une adresse email valide.
                </div>
              </div>
              <div className="mb-2">
                <input
                  type="tel"
                  className="form-control"
                  id="telephone"
                  name="telephone"
                  placeholder="Votre numéro de téléphone"
                  aria-label="Votre numéro de téléphone"
                  required
                  pattern="[0-9 .+\-]{8,}"
                />
                <div className="invalid-feedback">
                  Merci d'indiquer un numéro de téléphone valide (chiffres,
                  espaces, + . - ; 8 caractères minimum).
                </div>
              </div>
              <div className="mb-2">
                <input
                  type="text"
                  className="form-control"
                  id="sujet"
                  name="sujet"
                  placeholder="Sujet"
                  aria-label="Sujet"
                  required
                />
                <div className="invalid-feedback">
                  Merci d'indiquer le sujet de votre message.
                </div>
              </div>
              <div className="mb-3">
                <textarea
                  className="form-control"
                  id="message"
                  name="message"
                  rows="16"
                  placeholder="Votre message"
                  aria-label="Votre message"
                  required
                  minLength="10"
                ></textarea>
                <div className="invalid-feedback">
                  Votre message doit contenir au moins 10 caractères.
                </div>
              </div>
              <div className="text-center">
                <button type="submit" className="btn btn-primary">
                  Envoyer
                </button>
              </div>
            </form>
          </div>

          <div className="col-lg-6">
            <h2 className="section-title fw-bold">Mes coordonnées</h2>

            <div className="coordonnees mb-3">
              <h3 className="h4 mb-2">John Doe</h3>
              <div>
                <i className="bi bi-map" aria-hidden="true"></i>40 rue Laure
                Diebold
              </div>
              <div>
                <i className="bi bi-geo-alt" aria-hidden="true"></i>69009 Lyon,
                France
              </div>
              <div>
                <i className="bi bi-phone" aria-hidden="true"></i>10 20 30 40 50
              </div>
              <div>
                <i className="bi bi-envelope-paper" aria-hidden="true"></i>
                <a
                  href="mailto:john.doe@gmail.com"
                  className="text-reset text-decoration-none"
                >
                  john.doe@gmail.com
                </a>
              </div>
            </div>

            <iframe
              className="carte"
              title="Carte : 40 rue Laure Diebold, 69009 Lyon"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=40+rue+Laure+Diebold,+69009+Lyon&output=embed"
            ></iframe>
          </div>
        </div>
      </section>
    </main>
  );
}
