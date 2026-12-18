import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-badge">RB</span>
          <span>InternResume</span>
        </Link>

        <nav className="navbar-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Home
          </NavLink>
          <NavLink
            to="/create"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Create Resume
          </NavLink>
          <NavLink
            to="/resumes"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            My Resumes
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
