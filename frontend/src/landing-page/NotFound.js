import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container my-5 py-5">
      <div className="row text-center">
        <div className="col">
          <h3 className="headingTitle">404</h3>
          <h2 className="headingTitle">Page not found</h2>
          <p className="text-muted mt-3">
            We couldn&apos;t find the page you were looking for. Visit{" "}
            <Link to="/">SuRushi&apos;s home page</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
