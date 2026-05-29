import { Link, Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <div className="pokedex-shell">
      <header className="pokedex-header">
        <div className="lights">
          <span className="big-light"></span>
          <span className="small red"></span>
          <span className="small yellow"></span>
          <span className="small green"></span>
        </div>

        <h1>Pokédex</h1>

        <nav>
          <Link to="/">Inici</Link>
        </nav>
      </header>

      <main className="pokedex-screen">
        <Outlet />
      </main>

      <footer className="pokedex-footer">
        Sistema Pokémon v1.0
      </footer>
    </div>
  );
}