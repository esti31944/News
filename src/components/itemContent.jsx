// ItemContent.jsx
import React from "react";

import "../style/content.css";

export const ItemContent = ({ title, image, text }) => {
  return (
    <div className="content-card">
      {image && <img src={image} alt={title} className="content-image" />}
      <div className="content-body">
        <h3 className="content-title">{title}</h3>
        <p className="content-text">{text}</p>
      </div>
    </div>
  );
};
