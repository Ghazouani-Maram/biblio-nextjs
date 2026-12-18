import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark px-3">
      <Link className="navbar-brand" href="/">Bibliothèque</Link>
      <div className="navbar-nav">
        <Link className="nav-link" href="/">Accueil</Link>
        <Link className="nav-link" href="/books">Livres</Link>
        <Link className="nav-link" href="/servers">État du service</Link>
        <Link className="nav-link" href="/accounts">Mon compte</Link>
      </div>
    </nav>
  );
}