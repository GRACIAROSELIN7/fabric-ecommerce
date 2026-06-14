import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-white text-center py-5 mt-5">
      <div className="container">
        <h3>Fabric Print</h3>
        <p>Premium Fabric Printing Solutions</p>

        <div className="row mt-4">
          <div className="col-md-4">
            <h5>Products</h5>
            <p>Cotton Fabric</p>
            <p>Linen Fabric</p>
            <p>Silk Fabric</p>
          </div>

          <div className="col-md-4">
            <h5>Contact</h5>
            <p>📞 +91 9876543210</p>
            <p>📧 info@fabricprint.com</p>
          </div>

          <div className="col-md-4">
            <h5>Location</h5>
            <p>Tirupur, Tamil Nadu</p>
            <p>India</p>
          </div>
        </div>

        <hr />

        <p>© 2026 Fabric Print. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;