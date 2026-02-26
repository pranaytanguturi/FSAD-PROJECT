import React from "react";

const ServiceCard = ({ name, price }) => {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>{price}</p>
      <button className="primary">Hire</button>
    </div>
  );
};

export default ServiceCard;