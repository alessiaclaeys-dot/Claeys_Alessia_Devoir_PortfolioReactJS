// Les projets ont une image et un lien, les services utilisent une icône.
function Carte({ titre, texte, image, icone, techno, lien }) {
  return (
    <div className="col-md-6 col-lg-4">
      <article className="card h-100 text-center">
        {image ? (
          <img
            className="card-img-top"
            src={"/images/portfolio/" + image}
            alt={titre}
          />
        ) : (
          <i
            aria-hidden="true"
            className={"bi text-primary fs-1 icone-service " + icone}
          />
        )}
        <div className="card-body d-flex flex-column align-items-center">
          <h2 className="h3">{titre}</h2>
          <p className="card-text">{texte}</p>
          {image && (
            <a
              href={lien}
              className="btn btn-primary mt-auto"
              aria-label={"Voir le site " + titre}
            >
              Voir le site
            </a>
          )}
        </div>
        {techno && (
          <div className="card-footer text-body-secondary">{techno}</div>
        )}
      </article>
    </div>
  );
}
export default function Galerie({ titre, intro, elements }) {
  return (
    <main>
      <div className="banner" />
      <div className="container py-5">
        <div className="text-center">
          <h1>{titre}</h1>
          <p>{intro}</p>
          <hr className="titre-trait" />
        </div>
        <div className="row gx-4 gy-3 justify-content-center">
          {elements.map((item) => (
            <Carte key={item.titre} {...item} />
          ))}
        </div>
      </div>
    </main>
  );
}
