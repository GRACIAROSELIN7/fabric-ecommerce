import React from "react";
import "../custom.css";

const fabrics = [
  {
    name: "Cotton",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=600",
  },
  {
    name: "Linen",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
  },
  {
    name: "Silk",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600",
  },
  {
    name: "Printed",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
  },
];

const Main = () => {
  return (
    <>
      <div className="hero">
        <div className="hero-content">
          <h1>Fabric Printing Studio</h1>
          <p>Create your own fabric collections</p>
        </div>
      </div>

      <section className="collection">
        <h2 className="title">Fabric Collections</h2>

        <div className="grid">
          {fabrics.map((item, index) => (
            <div className="card" key={index}>

              <div className="image-box">
                <img src={item.image} alt={item.name} />
              </div>

              <h3>{item.name}</h3>

              <div className="hover-gallery">
                <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300" />
                <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300" />
                <img src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=300" />
              </div>

            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Main;