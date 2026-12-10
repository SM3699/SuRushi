import React from "react";
import { Link } from "react-router-dom";

function LeftSection({ imgUrl, productName, productDescription }) {
  return (
    <div className="container mt-5 mb-5 pt-2">
      <div className="row mt-3 mb-3 align-items-center gy-4">
        <div className="col-12 col-md-6">
          <img src={imgUrl} alt={productName} className="img-fluid" style={{ width: "90%" }} />
        </div>
        <div className="col-md-1 d-none d-md-block"></div>
        <div className="col-12 col-md-5">
          <h3 className="headingTitle">{productName}</h3>
          <p className="headingTitle mt-3 text-muted" style={{ lineHeight: 1.7 }}>
            {productDescription}
          </p>
          <div className="mt-4 d-flex gap-4 flex-wrap">
            <Link to="/login" className="textDecoration">
              Try demo <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </Link>
            <Link to="/signup" className="textDecoration">
              Create account <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
