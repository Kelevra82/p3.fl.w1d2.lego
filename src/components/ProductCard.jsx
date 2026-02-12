import React from "react";

export const ProductCard = ({ title, price, imageURL }) => {
  return (
    <div className="card">
      <img
        src={imageURL}
        className="card-img-top"
        alt={title}
      />
      <div className="card-body bg-">
        <h3 className="card-title">{title}</h3>
        <p className="card-text">${price}</p>
      </div>
    </div>
  );
};
