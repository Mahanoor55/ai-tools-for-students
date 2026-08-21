import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">

      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">

          <Link to="/" className="footer-logo">
            AI Tools Directory
          </Link>

          <p>
            Discover useful AI tools, guides and practical resources
            for students and beginners.
          </p>

        </div>


        {/* Explore */}
        <div className="footer-column">

          <h3>Explore</h3>

          <Link to="/">Home</Link>

          <Link to="/tools">AI Tools</Link>

          <Link to="/categories">Categories</Link>

          <Link to="/resources">Resources</Link>

        </div>


        {/* Learn */}
        <div className="footer-column">

          <h3>Learn</h3>

          <Link to="/resources/ai-basics">
            AI Basics
          </Link>

          <Link to="/resources/ai-for-students">
            AI for Students
          </Link>

          <Link to="/resources/ai-productivity">
            AI Productivity
          </Link>

          <Link to="/resources/ai-coding">
            AI & Coding
          </Link>

        </div>


        {/* About */}
        <div className="footer-column">

          <h3>Website</h3>

          <Link to="/about">About</Link>

          <Link to="/resources">Learning Resources</Link>

          <Link to="/tools">Explore AI Tools</Link>

        </div>

      </div>


      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} AI Tools Directory.
          All rights reserved.
        </p>

        <p>
          Built for students & beginners.
        </p>

      </div>

    </footer>
  );
}

export default Footer;