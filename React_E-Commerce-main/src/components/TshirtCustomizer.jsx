import React, { useState } from "react";
import "../custom.css";

const galleryImages = [
  "https://images.unsplash.com/photo-1521334884684-d80222895322?w=300",
  "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=300",
];

const TshirtCustomizer = () => {
  const [design, setDesign] = useState(null);
  const [color, setColor] = useState("#ffffff");

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setDesign(URL.createObjectURL(file));
    }
  };

  return (
    <div className="customizer">

      <h2>T-Shirt Customizer</h2>

      {/* TSHIRT PREVIEW */}
      <div className="tshirt-box" style={{ backgroundColor: color }}>
        {design ? (
          <img src={design} className="design" alt="design" />
        ) : (
          <p>Upload or select design</p>
        )}
      </div>

      {/* CONTROLS */}
      <div className="controls">

        {/* UPLOAD */}
        <input type="file" onChange={handleUpload} />

        {/* COLOR CHANGE */}
        <div className="colors">
          <button onClick={() => setColor("#ffffff")}>White</button>
          <button onClick={() => setColor("#000000")}>Black</button>
          <button onClick={() => setColor("#ff4d4d")}>Red</button>
          <button onClick={() => setColor("#4da6ff")}>Blue</button>
        </div>

      </div>

      {/* GALLERY */}
      <h3>Design Gallery</h3>

      <div className="gallery">
        {galleryImages.map((img, index) => (
          <img
            key={index}
            src={img}
            onClick={() => setDesign(img)}
            alt="gallery"
          />
        ))}
      </div>

    </div>
  );
};

export default TshirtCustomizer;