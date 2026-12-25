import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
export default function Header({ liens }) {
  const [ouvert, setOuvert] = useState(false);
  return (
    <header className="sticky-top">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid px-4 px-lg-5">
          <Link
            to="/"
            className="navbar-brand"
            onClick={() => setOuvert(false)}
          >
            JOHN DOE
          </Link>
          <button
            type="button"
            className="navbar-toggler"
            aria-label="Menu"
            aria-expanded={ouvert}
            aria-controls="menu"
            onClick={() => setOuvert(!ouvert)}
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div
            id="menu"
            className={"navbar-collapse collapse" + (ouvert ? " show" : "")}
          >
            <div className="navbar-nav ms-auto text-uppercase">
              {liens.map(({ url, label }) => (
                <NavLink
                  end
                  key={url}
                  to={url}
                  className="nav-link"
                  onClick={() => setOuvert(false)}
                >
                  {url === "/" ? "Home" : label}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
