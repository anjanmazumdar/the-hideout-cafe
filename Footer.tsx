"use client";

import { FaFacebookF, FaInstagram, FaMapMarkerAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">

        <div className="footer-box">
          <h2>The HideOut Café</h2>
          <p>
            A perfect place to enjoy delicious food, refreshing coffee and
            unforgettable moments with your loved ones.
          </p>
        </div>

        <div className="footer-box">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-box">
          <h3>Follow Us</h3>

          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaMapMarkerAlt /></a>
          </div>

          <p>© 2026 The HideOut Café. All Rights Reserved.</p>
        </div>

      </div>
    </footer>
  );
}