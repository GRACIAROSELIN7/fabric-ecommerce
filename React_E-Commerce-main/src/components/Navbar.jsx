import React from "react";
import { NavLink } from "react-router-dom";
import "../custom.css";

const Navbar = () => {
  return (
    <nav className="navbar">

      <div className="logo">
        FabricPrint
      </div>

      <div className="menu">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/product">Collections</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/customize">Customize</NavLink>
      </div>

    </nav>
  );
};

export default Navbar;