import { useState } from "react";
import "./SertifikatGrid.css";

const SertifikatGrid = ({ items, onItemClick }) => {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <div className="sertifikat-grid">
      <div className="sertifikat-grid-container">
        {items.map((item) => (
          <div
            key={item.id}
            className="sertifikat-card"
            onMouseEnter={() => setHoveredCard(item.id)}
            onMouseLeave={() => setHoveredCard(null)}
            onClick={() => onItemClick(item)}
          >
            <div className="sertifikat-image-container">
              <img
                src={item.image}
                alt={item.title}
                className="sertifikat-image"
              />
              <div className="sertifikat-overlay">
                <div className="sertifikat-overlay-content">
                  <span className="sertifikat-view-text">View Details</span>
                </div>
              </div>
            </div>
            <div className="sertifikat-content">
              <h3 className="sertifikat-title">{item.title}</h3>
              <p className="sertifikat-subtitle">{item.subtitle}</p>
              <p className="sertifikat-description">{item.fullDescription}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SertifikatGrid;
