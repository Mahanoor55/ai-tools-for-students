import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="not-found-page">

      <div className="not-found-card">

        <div className="not-found-number">
          404
        </div>

        <span className="not-found-badge">
          Page Not Found
        </span>

        <h1>
          Oops! This page doesn't exist.
        </h1>

        <p>
          The page you are looking for may have been moved,
          removed, or the URL may be incorrect.
        </p>

        <div className="not-found-actions">

          <Link
            to="/"
            className="primary-btn"
          >
            Go to Home
          </Link>

          <Link
            to="/tools"
            className="secondary-btn"
          >
            Explore AI Tools
          </Link>

        </div>

      </div>

    </main>
  );
}

export default NotFound;