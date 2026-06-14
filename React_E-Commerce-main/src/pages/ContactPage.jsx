import React from "react";
import { Navbar, Footer } from "../components";

const ContactPage = () => {
  return (
    <>
      <Navbar />

      <div className="container py-5">
        <h1 className="text-center mb-5">Contact Us</h1>

        <div className="row">
          <div className="col-md-6 mx-auto">
            <form>
              <input
                type="text"
                className="form-control mb-3"
                placeholder="Your Name"
              />

              <input
                type="email"
                className="form-control mb-3"
                placeholder="Your Email"
              />

              <textarea
                className="form-control mb-3"
                rows="5"
                placeholder="Your Message"
              ></textarea>

              <button className="btn btn-dark w-100">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default ContactPage;