import React from "react";
import { CiSearch } from "react-icons/ci";
import { SlHandbag } from "react-icons/sl";

import "./Navbar.css";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <div className="navbar-main-container">

      {/* LEFT MENU */}
      <ul className="list-main-container">
        
        <Link to="/" className="link-class"><li>Home</li></Link>
        <Link to="/about-us" className="link-class"> <li>About Us</li></Link>
        <Link to="/shoes" className="link-class"><li>Shoes</li></Link>
        <Link to="/sustainability" className="link-class"><li>Sustainability</li></Link>
        <Link to="/reviews" className="link-class"><li>Reviews</li></Link>
         <Link to="/contact-us" className="link-class"><li>Contact US</li></Link>
    
      </ul>

      {/* LOGO */}
      <div className="navbar-middle-container">
        <img src="image-removebg-preview.png" className="navbar-logo" />
        <h1 className="brand-name">WAPARS</h1>
      </div>

      {/* RIGHT ITEMS */}
      <div className="navbar-right-container">
        <div className="right-icon-container">
          <CiSearch size={22} />
        </div>

        <div className="right-icon-container">
          <SlHandbag size={22} />
        </div>

        <button className="connect-btn">Let’s Connect</button>
      </div>

    </div>
  );
};

export default Navbar;
