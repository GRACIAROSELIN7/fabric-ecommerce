import React from "react";
import { Navbar, Footer } from "../components";

const AboutPage = () => {
  return (
    <>
      <Navbar />

      <div className="container py-5">
        <h1 className="text-center mb-4">About Fabric Print</h1>

        <p className="lead text-center">
          Fabric Print is a premium textile printing company providing
          high-quality cotton, linen, silk and digital printed fabrics.
        </p>

        <div className="row mt-5">
          <div className="col-md-6">
            <img
              src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800"
              className="img-fluid rounded"
              alt="Fabric"
            />
          </div>

          <div className="col-md-6">
            <h3>Our Mission</h3>
            <p>
              To provide innovative fabric printing solutions with premium
              quality materials and modern technology.
            </p>

            <h3>Our Vision</h3>
            <p>
              To become India's leading custom fabric printing brand.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default AboutPage;