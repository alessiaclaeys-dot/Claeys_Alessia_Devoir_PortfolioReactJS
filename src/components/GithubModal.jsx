import { useState, useEffect } from "react";
const compte = "github-john-doe";
function Profil({ profil }) {
  const lignes = [
    ["geo-alt", profil.location],
    ["card-text", profil.bio],
    ["box", "Repositories : " + profil.public_repos],
    ["people", "Followers : " + profil.followers],
    ["people", "Following : " + profil.following],
  ];
  return (
    <div className="row g-4">
      <div className="col-md-6">
        <img
          className="img-fluid"
          src="/images/modale.jpg"
          alt="Illustration du profil de John Doe"
        />
      </div>
      <div className="col-md-6">
        <ul className="list-group list-group-flush">
          <li className="list-group-item bg-transparent">
            <i className="bi bi-person me-2" />
            <a
              href={profil.html_url}
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              {profil.name || profil.login}
            </a>
          </li>
          {lignes.map(([icone, texte], i) => (
            <li className="list-group-item bg-transparent" key={i}>
              <i className={"bi me-2 bi-" + icone} />
              {texte}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
export default function GithubModal() {
  const [profil, setProfil] = useState(null);
  const [erreur, setErreur] = useState(false);
  // App garde la modale montée pendant toute la navigation.
  useEffect(() => {
    fetch("https://api.github.com/users/" + compte)
      .then((rep) => {
        if (!rep.ok) throw Error("Profil indisponible");
        return rep.json();
      })
      .then(setProfil)
      .catch(() => setErreur(true));
  }, []);
  return (
    <div
      className="modal fade"
      id="github"
      tabIndex="-1"
      aria-labelledby="titreGithub"
      data-bs-theme="dark"
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content text-body">
          <div className="modal-header">
            <h2 className="modal-title fs-5" id="titreGithub">
              Mon profil GitHub
            </h2>
            <button
              className="btn-close"
              aria-label="Fermer"
              data-bs-dismiss="modal"
            />
          </div>
          <div className="modal-body p-4" aria-live="polite">
            {erreur ? (
              <p>
                Profil indisponible.{" "}
                <a href={"https://github.com/" + compte}>Voir sur GitHub</a>
              </p>
            ) : profil ? (
              <Profil profil={profil} />
            ) : (
              "Chargement…"
            )}
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" data-bs-dismiss="modal">
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
