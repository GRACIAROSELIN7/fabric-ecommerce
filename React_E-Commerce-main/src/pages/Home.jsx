import React from "react";
import { Navbar, Main, Products, Footer } from "../components";
import TshirtCustomizer from "../components/TshirtCustomizer";

function Home() {
  return (
    <>
      <Navbar />
      <Main />
      <Products />
      <TshirtCustomizer />
      <Footer />
    </>
  );
}

export default Home;