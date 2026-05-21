import React from "react";

export default function CountryDetailShimmer() {
  return (
    <div className="country-details-container">
      <div className="back-btn shimmer-backBtn"></div>
      <div className="country-details shimmer-CountryDetail">
        <div className="img"></div>
        <div className="details-text-container">
          <div className="heading"></div>
          <div className="details-text shimmer-details-text">

            {Array.from({ length: 10 }, (_, i) => {
              return <span key={i}></span>;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
