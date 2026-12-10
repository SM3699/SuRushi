import React from "react";
import { Link } from "react-router-dom";

function RightSection({ imgUrl, productName, productDescription }) {
  return (
    <div className="container mt-5 mb-5">
      <div className="row mt-4 align-items-center gy-4">
        <div className="col-12 col-md-5">
          <h3 className="headingTitle">{productName}</h3>
          <p className="headingTitle mt-3 text-muted" style={{ lineHeight: 1.7 }}>
            {productDescription}
          </p>
          <div className="mt-4">
            <Link to="/login" className="textDecoration">
              Open terminal <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </Link>
          </div>
        </div>
        <div className="col-md-1 d-none d-md-block"></div>
        <div className="col-12 col-md-6 pt-2">
          <img src={imgUrl} alt={productName} className="img-fluid" style={{ width: "95%" }} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
