import "../styles/accueil.css";
import { competences } from "../data";
// Le niveau transmis par les props sert aussi à dimensionner la barre en CSS.
function Competence({ nom, niveau, couleur }) {
  return (
    <div className="mb-4">
      <div className="fs-5 text-uppercase">
        {nom} {niveau}%
      </div>
      <div
        className="progress"
        role="progressbar"
        aria-label={nom}
        aria-valuenow={niveau}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className={"progress-bar bg-" + couleur} />
      </div>
    </div>
  );
}
export default function Accueil() {
  return (
    <>
      <header className="hero d-flex align-items-center justify-content-center text-center text-white">
        <div className="container">
          <h1 className="display-3 fw-bold">Bonjour, je suis John Doe</h1>
          <h2 className="display-5 fw-bold">Développeur web full stack</h2>
          <button
            className="btn btn-danger mt-3"
            data-bs-toggle="modal"
            data-bs-target="#github"
          >
            En savoir plus
          </button>
        </div>
      </header>

      <main className="container">
        <section id="apropos" className="main-card bg-white shadow rounded p-4">
          <div className="row g-5">
            <div className="col-lg-6">
              <h2 className="section-title h1 fw-bold">À propos</h2>
              <img
                src="/images/john-doe-about.jpg"
                className="img-fluid rounded mb-3 w-100 about-img"
                alt="John Doe devant son ordinateur"
              />
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio,
                necessitatibus consectetur tempore perferendis nostrum, ex
                delectus reiciendis impedit aut iure enim placeat? Natus, neque
                at?
              </p>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio,
                necessitatibus consectetur tempore perferendis nostrum, ex
                delectus reiciendis impedit aut iure enim placeat? Natus, neque
                at?
              </p>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio,
                necessitatibus consectetur tempore perferendis nostrum, ex
                delectus reiciendis impedit aut iure enim placeat? Natus, neque
                at?
              </p>
            </div>

            <div className="col-lg-6">
              <h2 className="section-title h1 fw-bold">Mes compétences</h2>
              {competences.map((c) => (
                <Competence key={c.nom} {...c} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
