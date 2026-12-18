import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          InternResume &mdash; Built for students &amp; interns with the MERN Stack.
        </p>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/create">Create Resume</Link>
          <Link to="/resumes">My Resumes</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
