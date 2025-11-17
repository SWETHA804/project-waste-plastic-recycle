import React from "react";
import "./Footer.css";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        {/* LEFT SECTION */}
        <div className="footer-section footer-logo-section">
          <div className="footer-logo">
            <img src="./image-removebg-preview.png" alt="logo" className="footer-image" />
            <h2>WAPARS</h2>
          </div>

          <p className="footer-desc">
            Transforming waste plastic into stylish, eco-friendly shoes. Join us
            in our sustainable journey. Step forward with a greener footprint.
          </p>

          <div className="footer-socials">
            <FaFacebookF className="social-icon" />
            <FaLinkedinIn className="social-icon" />
            <FaInstagram className="social-icon" />
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-section">
          <h3 className="footer-title">QUICK LINKS</h3>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Shoes</li>
            <li>Sustainability</li>
            <li>Reviews</li>
          </ul>
        </div>

        {/* INFORMATION */}
        <div className="footer-section">
          <h3 className="footer-title">INFORMATION</h3>
          <ul>
            <li>Track YOUR Order</li>
            <li>The Journey</li>
            <li>Why WAPERS</li>
            <li>Our Stores</li>
            <li>FAQ</li>
          </ul>
        </div>

        {/* GUIDES */}
        <div className="footer-section">
          <h3 className="footer-title">GUIDES</h3>
          <ul>
            <li>Schedule A Return/ Exchange</li>
            <li>Shoe Care</li>
            <li>Return Policy</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>
      </div>

      <hr className="footer-divider" />

      <p className="footer-copy">©2024 WAPERS Pvt. Ltd.</p>
    </footer>
  );
};

export default Footer;
