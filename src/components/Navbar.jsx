import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Csatahajók</Link>

        <div className="navbar-nav">
          <Link className="nav-link" to="/">Főoldal</Link>
          <Link className="nav-link" to="/csata/Denmark%20Strait">A Denmark Strait csata</Link>
        </div>
      </div>
    </nav>
  );
}
