import React, { useState } from "react";
import "./contact.css";
import footericon from "../Navbar/navbar-images/icon.png";
import calling from "./contact-images/map-location.png";

import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";

import {
  faEnvelope,
  faLocationDot,
  faPhone,
  faAngleRight,
} from "@fortawesome/free-solid-svg-icons";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    city: "",
    occupation: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    for (let key in formData) {
      if (!formData[key]) {
        alert("⚠️ Please fill in all the fields!");
        return;
      }
    }

    localStorage.setItem("contactFormData", JSON.stringify(formData));
    alert("✅ Your data has been submitted!");

    setFormData({
      name: "",
      email: "",
      mobile: "",
      city: "",
      occupation: "",
      message: "",
    });
  };

  return (
    <div className="contact-page">

      {/* HEADER */}
      <header className="contact-header">
        <h1>Contact Us</h1>
        <p>Get in touch with us for any inquiries or assistance</p>
      </header>

      {/* MAIN SECTION */}
      <section className="contact-container">

        {/* LEFT PANEL */}
        <div className="contact-left">

          <div className="info-box">
            <FontAwesomeIcon icon={faPhone} />
            <div>
              <p className="info-label">CALL US</p>
              <h3 className="info-value">+91 7981107131</h3>
            </div>
          </div>

          <div className="info-box">
            <FontAwesomeIcon icon={faEnvelope} />
            <div>
              <p className="info-label">MAKE A QUOTE</p>
              <h3 className="info-value">info@futureinvo.com</h3>
            </div>
          </div>

          <div className="info-box">
            <FontAwesomeIcon icon={faLocationDot} />
            <div>
              <p className="info-label">LOCATION</p>
              <h3 className="info-value">
                13th floor, Manjeera Trinity Corporate, KPHB phase 3, beside LULU Mall, Hyderabad
              </h3>
            </div>
          </div>

          <a
            href="https://www.google.com/maps?q=Manjeera+Trinity+Corporate,+Hyderabad"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={calling} alt="Map location" className="map-image" />
          </a>
        </div>

        {/* RIGHT PANEL */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>What's on your mind?</h2>
          <p className="form-desc">Please fill out the form below.</p>

          <label>Name*</label>
          <input name="name" value={formData.name} onChange={handleChange} placeholder="Enter your name" />

          <label>Email*</label>
          <input name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" />

          <div className="two-fields">
            <div>
              <label>Mobile*</label>
              <input name="mobile" maxLength="10" value={formData.mobile} onChange={handleChange} placeholder="Mobile number" />
            </div>

            <div>
              <label>City*</label>
              <input name="city" value={formData.city} onChange={handleChange} placeholder="City" />
            </div>
          </div>

          <label>Occupation*</label>
          <input name="occupation" value={formData.occupation} onChange={handleChange} placeholder="Occupation" />

          <label>Message*</label>
          <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Enter message" />

          <button type="submit">Submit</button>
        </form>

      </section>

    
    <div className="footer-contact">
    
      <div className="footer-inner">
    
        {/* Logo + Description + Social */}
        <div className="footer-col footer-about">
          <img src={footericon} alt="Company Logo" loading="lazy"/>
    
          <p>
            Join us to gain industry insights and hands-on experience
            for success in the digital world.
          </p>
    
          <div className="icn">
            <a href="https://facebook.com"><FontAwesomeIcon icon={faFacebookF} /></a>
            <a href="https://linkedin.com"><FontAwesomeIcon icon={faLinkedin} /></a>
            <a href="https://instagram.com"><FontAwesomeIcon icon={faInstagram} /></a>
          </div>
        </div>
    
        {/* Quick Links */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <Link to="/"><FontAwesomeIcon icon={faAngleRight} /> Future Invo IT Solutions</Link>
          <Link to="/OurServicesPage"><FontAwesomeIcon icon={faAngleRight} /> Our Services</Link>
          <Link to="/About"><FontAwesomeIcon icon={faAngleRight} /> FAQ's</Link>
          <Link to="/Contact"><FontAwesomeIcon icon={faAngleRight} /> Contact Us</Link>
          <Link to="/Trainings"><FontAwesomeIcon icon={faAngleRight} /> Careers</Link>
        </div>
    
        {/* IT Services */}
        <div className="footer-col">
          <h3>IT Services</h3>
          <Link to="/ItConsulting"><FontAwesomeIcon icon={faAngleRight} /> IT Solutions</Link>
          <Link to="/ItConsulting"><FontAwesomeIcon icon={faAngleRight} /> IT Consulting</Link>
          <Link to="/WebDevelopment"><FontAwesomeIcon icon={faAngleRight} /> Web Development</Link>
          <Link to="/MobileApplications"><FontAwesomeIcon icon={faAngleRight} /> App Development</Link>
          <Link to="/Trainings"><FontAwesomeIcon icon={faAngleRight} /> Trainings</Link>
        </div>
    
        {/* Contact */}
        <div className="footer-col">
          <h3>Contact Us</h3>
    
          <a href="https://maps.google.com">
            <FontAwesomeIcon icon={faLocationDot} />  
            13th Floor, Manjeera Trinity Corporate,<br />
            KPHB Phase 3, Beside LULU Mall, Hyderabad
          </a>
    
          <a href="mailto:info@futureinvo.com">
            <FontAwesomeIcon icon={faEnvelope} /> info@futureinvo.com
          </a>
    
          <a href="tel:+917981107131">
            <FontAwesomeIcon icon={faPhone} /> +91 7981107131
          </a>
        </div>
    
      </div>
    
    </div>
    
    <div className="last-line-contact">
      <i>© 2025 Futureinvo IT Solutions</i>
      <i>Terms & Conditions</i>
      <i>Privacy Policy</i>
    </div>
    </div>
    
  );
}
