import React from "react";
import { Link } from "react-router-dom";

function Team() {
  return (
    <div className="container my-5">
      <div className="row p-3 mt-4 text-center">
        <h2 className="headingTitle fs-4">Developer</h2>
      </div>
      <div className="row my-4 pt-3 align-items-center gy-4">
        <div className="col-md-1 d-none d-md-block"></div>
        <div className="col-12 col-md-4 text-center">
          <img
            src="media/images/surajMane.svg.jpeg"
            alt="Suraj Mane"
            style={{ borderRadius: "100%", width: "210px", height: "210px", objectFit: "cover" }}
          />
          <h5 className="text-muted mt-3">Suraj Mane</h5>
          <p className="text-muted">Full-Stack Developer &amp; Creator</p>
        </div>
        <div className="col-12 col-md-6">
          <p className="text-muted heroPinfo">
            Suraj designed and engineered SuRushi Trade as a full-stack simulated trading application demonstrating React state architecture, RESTful Node/Express APIs, MongoDB ledger modeling, and cloud deployment.
          </p>
          <p className="text-muted heroPinfo">
            The project focuses on reliable financial workflows, transparent simulation mechanics, and clean user experience.
          </p>
          <p className="text-muted heroPinfo">
            Explore{" "}
            <Link to="/login" className="textDecoration">Demo Login</Link> /{" "}
            <Link to="/products" className="textDecoration">Features</Link> /{" "}
            <Link to="/support" className="textDecoration">FAQ</Link>
          </p>
        </div>
        <div className="col-md-1 d-none d-md-block"></div>
      </div>
    </div>
  );
}

export default Team;
