import { Link, NavLink, Outlet } from "react-router";
import "./Layout.css";

function Layout() {
  return (
    <>
      <header className="header">
        <div className="container header__inner">
          <Link to="/" className="logo">
            <span className="logo__icon" aria-hidden="true">
              TJ
            </span>
            Training Journal
          </Link>

          <nav className="nav" aria-label="Navigation principale">
            <NavLink to="/" end className="nav__link">
              Séances
            </NavLink>
            <NavLink to="/exercises" className="nav__link">
              Exercices
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="container main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <span>© 2026 Training Journal · Projet Wild Code School</span>
          <a
            href="https://github.com/Xodia-stack/full-stack-trainingJournal"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </footer>
    </>
  );
}

export default Layout;
