import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/Group 3.png";

const Navbar = () => {
  const navlinks = [
    { to: "/", label: "Home" },
    { to: "/aboutus", label: "About Us" },
    { to: "/hiddenplaces", label: "Hidden Places" },
  ];

  return (
    <nav className="navbar">
      <div className="logo-section">
        <img
          src={logo}
          alt="Visit Nepal 2028"
          className="logo"
        />

        <div>
          <h1 className="title">Visit Nepal 2028</h1>
          <p className="slogan">
            Discover the Himalayas, Experience the Heart of Nepal
          </p>
        </div>
      </div>

      <ul className="nav-links">
        {navlinks.map((link, index) => (
          <li key={index}>
            <Link to={link.to}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;