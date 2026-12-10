import React from "react";
import { Link } from "react-router-dom";

function Education() {
  return (
    <div className="container my-3 p-4 p-md-5">
      <div className="row align-items-center gy-4">
        <div className="col-12 col-md-5">
          <img src="media/images/education.svg" alt="Market education" className="img-fluid" style={{ width: "90%" }} />
        </div>
        <div className="col-md-1 d-none d-md-block"></div>
        <div className="col-12 col-md-6">
          <h2 className="headingTitle">Learn by Practicing</h2>
          <p className="text-muted mt-3">
            Understand how weighted-average cost basis, realised vs. unrealised P&amp;L, and margin tracking work in practice without risking capital.
          </p>
          <Link to="/products" className="textDecoration">
            Explore trading tools <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </Link>

          <p className="text-muted mt-4">
            Have questions about how the paper trading simulator works or how virtual funds are reset?
          </p>
          <Link to="/support" className="textDecoration">
            Visit help portal <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Education;
