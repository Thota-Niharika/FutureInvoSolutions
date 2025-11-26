import React from 'react'
import "./Faq.css"
import bgimg from "./navbar-images/bgimg.png"
import footericon from "../Navbar/navbar-images/icon.png"
import { faFacebookF, faTwitter, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";


import { faEnvelope, faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";
import img3 from "../block1-images/imgg33.jpg"
import img4 from "../block1-images/imgg44.jpg"
import { Link } from "react-router-dom";

import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import onee from "./our-offering-images/onee.png"
import twoo from "./our-offering-images/twoo.png"
import threee from "./our-offering-images/threee.png"
import fourr from "./our-offering-images/fourr.png"
import fivee from "./our-offering-images/fivee.png"
import sixx from "./our-offering-images/sixx.png"


import user from "./why-choose/user.png"
import bag from "./why-choose/bag.png";
import time from "./why-choose/time.png";
import calculator from "./why-choose/calculator.png";
import notes from "./why-choose/notes.png"



import { faAnglesDown } from "@fortawesome/free-solid-svg-icons";

export default function Faq() {
  return (
  

       <>

       {/* ABOUT PAGE MAIN WRAPPER */}
<div className="about-wrapper">

  {/* HERO SECTION */}
  <section className="about-hero-section">
    <div className="about-hero-left">
      <h1>
        Driving Innovation Through <br /> Tailored IT Solutions
      </h1>

      <p>
        At FutureInvo IT Solutions, we specialize in delivering cutting-edge IT services 
        designed to meet the unique needs of businesses across industries. From web development 
        and digital marketing to ERP, IT product development, and consultancy — our expert team is 
        committed to helping you achieve success in the digital world.
      </p>
    </div>

    <div className="about-hero-image">
      <img src={bgimg} alt="About Hero" />
    </div>
  </section>

  {/* ABOUT DETAILS SECTION */}
  <section className="about-details-section">

    <div className="about-details-left">
      <img src={img3} alt="Team Work 1" className="about-img-1" />
      <img src={img4} alt="Team Work 2" className="about-img-2" />
    </div>

    <div className="about-details-right">

      <h2 className="about-subtitle">ABOUT FutureInvo IT Solutions</h2>

      <h2 className="about-title">
        Achieving Business Success <br />
        Through Ultramodern <span>Technology</span>
      </h2>

      <p className="about-description">
        FutureInvo IT Solutions is dedicated to transforming innovative ideas into impactful 
        technological solutions. Our team of experts combines industry knowledge with advanced 
        technology to help businesses navigate the complexities of the digital landscape. We focus 
        on understanding our client's unique challenges and delivering customized strategies that 
        drive measurable success.
      </p>

      <p className="about-description">
        Founded in 2021, FutureInvo Solutions began its journey as a partnership firm with a bold 
        vision to redefine digital transformation through innovation, intelligence, and integrity. 
        Today, we have grown into FutureInvo Solutions Pvt. Ltd., officially registered under the 
        Ministry of Corporate Affairs (MCA), Government of India.
      </p>

      <p className="about-description">
        What started as a small tech venture has grown into a dynamic IT organization powered by 
        98 professionals and a strong record of delivering excellence across 32+ successful client 
        projects in various domains.
      </p>

      <p className="about-description">
        Over the past four years, FutureInvo Solutions has built a reputation as a trusted technology 
        partner for startups, enterprises, and educational institutions — delivering impactful, 
        end-to-end digital solutions including custom web applications, AI-driven platforms, cloud 
        systems, digital marketing ecosystems, and enterprise automation tools.
      </p>

    </div>
  </section>





  {/* WORD SLIDER SECTION */}
<div className="about-word-slider">
  <div className="word-slider-track">
    <div className="word-slider-items">
      <h2>Digital Marketing *</h2>
      <h2>Web Development *</h2>
      <h2>App Development *</h2>
      <h2>Trainings *</h2>
      <h2>Application Development *</h2>

      {/* Duplicate for infinite scroll */}
      <h2>Digital Marketing *</h2>
      <h2>Web Development *</h2>
      <h2>App Development *</h2>
      <h2>Trainings *</h2>
      <h2>Application Development *</h2>
    </div>
  </div>
</div>


{/* OUR OFFERING SECTION */}
<section className="about-offering-section">
  <div className="about-offering-header">
    <h2 className="offering-title-main">Our Offering</h2>
    <h2 className="offering-title-sub">Pioneering and Advancing Technology Trends</h2>
  </div>

  <div className="offering-grid">

    <div className="offering-card">
      <img src={onee} className="offering-img" alt="IT Consultancy" />
      <p className="offering-text">
        Our IT Consultancy offers expert, tailored solutions to strategically optimize 
        your technology and drive business success.
      </p>
    </div>

    <div className="offering-card">
      <img src={twoo} className="offering-img" alt="Web Development" />
      <p className="offering-text">
        We build robust, scalable websites to meet your business needs, ensuring a seamless 
        and engaging user experience.
      </p>
    </div>

    <div className="offering-card">
      <img src={threee} className="offering-img" alt="UI/UX Design" />
      <p className="offering-text">
        Our visually appealing and user-friendly designs captivate your audience, enhancing 
        overall engagement and satisfaction.
      </p>
    </div>

    <div className="offering-card">
      <img src={fourr} className="offering-img" alt="App Development" />
      <p className="offering-text">
        We develop innovative mobile apps focused on delivering exceptional user experiences 
        aligned with your business goals.
      </p>
    </div>

    <div className="offering-card">
      <img src={fivee} className="offering-img" alt="Digital Marketing" />
      <p className="offering-text">
        Our digital marketing strategies boost your online presence and connect you effectively 
        with your target audience.
      </p>
    </div>

    <div className="offering-card more-services">
      <img src={sixx} className="offering-img" alt="More Services" />
      <h3>For More <br /> Services</h3>
    </div>

  </div>
</section>


{/* BRAND TRUST SECTION */}
<section className="about-brand-trust">
  <h2 className="brand-trust-title">
    <span className="line"></span>
    Brand Trust Us
    <span className="line"></span>
  </h2>

  <div className="brand-scroll-container">
    <div className="brand-scroll-track">

      <em>Swagruha Sweets</em>
      <em>Branic</em>
      <em>Aravind Realtors</em>
      <em>Akshaya Chits</em>
      <em>Flexi Works</em>
      <em>Navajyothi</em>
      <em>And Many More</em>

      {/* Duplicate for seamless infinite scroll */}
      <em>Swagruha Sweets</em>
      <em>Branic</em>
      <em>Aravind Realtors</em>
      <em>Akshaya Chits</em>
      <em>Flexi Works</em>
      <em>Navajyothi</em>
      <em>And Many More</em>

    </div>
  </div>
</section>
{/* WHY CHOOSE US – ABOUT PAGE */}
<section className="about-choose-section">

  <div className="about-choose-header">
    <h2 className="about-choose-title">Why Choose Us?</h2>
    <p className="about-choose-subtitle">
      Your trusted partner for cutting-edge IT solutions and digital transformation
    </p>
  </div>

  <div className="about-choose-cards">

    <div className="about-choose-card">
      <img src={user} className="about-card-icon" alt="IT Expertise" />
      <h3 className="about-card-title">Extensive IT Expertise</h3>
      <p className="about-card-text">
        Access to a team of skilled and certified professionals across technologies 
        like Node.js, React.js, AWS, Azure, and more.
      </p>
    </div>

    <div className="about-choose-card">
      <img src={bag} className="about-card-icon" alt="Engagement Models" />
      <h3 className="about-card-title">Flexible Engagement Models</h3>
      <p className="about-card-text">
        Contract, hire-on-contract, contract-to-hire, full-time, or offshore/on-site 
        as per your project requirements.
      </p>
    </div>

    <div className="about-choose-card">
      <img src={time} className="about-card-icon" alt="Quick Delivery" />
      <h3 className="about-card-title">Quick Turnaround</h3>
      <p className="about-card-text">
        Fast onboarding and rapid project delivery to help your business stay ahead.
      </p>
    </div>

    <div className="about-choose-card">
      <img src={calculator} className="about-card-icon" alt="Experience" />
      <h3 className="about-card-title">Cross-Industry Experience</h3>
      <p className="about-card-text">
        Proven success across IT consulting, cloud services, digital marketing, and 
        enterprise solutions.
      </p>
    </div>

    <div className="about-choose-card">
      <img src={notes} className="about-card-icon" alt="SLA Delivery" />
      <h3 className="about-card-title">SLA-Driven Delivery</h3>
      <p className="about-card-text">
        Dedicated account management, transparent processes, and efficient digital 
        solutions.
      </p>
    </div>

  </div>

</section>



   {/* Footer Section */}
<footer className="about-footer-container">
  <div className="faq-footer-content">
    <div className="faq-footer-brand">
      <img src={footericon} alt="Footer Icon" />
      <p>Join us to gain industry insights and hands-on experience for success in the digital world.</p>

      <div className="faq-social-icons">
        <a href="https://www.facebook.com/people/Future-Invo-Solutions/61580202340169/?rdid=LstbBpV1YxqmLsX3&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F19agqq2zMh%2F" aria-label="Facebook">
          <FontAwesomeIcon icon={faFacebookF} />
        </a>
        <a href="https://www.linkedin.com/in/futureinvosolutions/?originalSubdomain=in" aria-label="LinkedIn">
          <FontAwesomeIcon icon={faLinkedin} />
        </a>
        <a href="https://www.instagram.com/futureinvosolutions/?igsh=YmZ6anF1dmQ3aDhr#" aria-label="Instagram">
          <FontAwesomeIcon icon={faInstagram} />
        </a>
      </div>
    </div>

    <div className="faq-footer-links">
      <div className="faq-footer-links-group">
        <h3>Quick Links</h3>
        <Link to="/"><FontAwesomeIcon icon={faAngleRight} /> Future Invo IT Solutions</Link>
        <Link to="/OurServicesPage"><FontAwesomeIcon icon={faAngleRight} /> Our Services</Link>
        <Link to="/About"><FontAwesomeIcon icon={faAngleRight} /> FAQ'S</Link>
        <Link to="/Contact"><FontAwesomeIcon icon={faAngleRight} /> Contact Us</Link>
        <Link to="/Trainings"><FontAwesomeIcon icon={faAngleRight} /> Careers</Link>
      </div>

      <div className="faq-footer-links-group">
        <h3>IT Services</h3>
        <Link><FontAwesomeIcon icon={faAngleRight} /> IT Solutions</Link>
        <Link><FontAwesomeIcon icon={faAngleRight} /> IT Consulting</Link>
        <Link to="/WebDevelopmentService"><FontAwesomeIcon icon={faAngleRight} /> Web Development</Link>
        <Link to="/MobileApplications"><FontAwesomeIcon icon={faAngleRight} /> App Development</Link>
        <Link to="/Trainings"><FontAwesomeIcon icon={faAngleRight} /> Trainings</Link>
      </div>

      <div className="faq-footer-links-group">
        <h3>Contact Us</h3>
        <a href="https://www.google.com/maps?q=Manjeera+Trinity+Corporate,+Hyderabad">
          <FontAwesomeIcon icon={faLocationDot} /> 
          13th floor, Manjera Trinity corporate,<br /> 
          Kphb phase 3, beside lulu mall,<br /> 
          Hyderabad
        </a>
        <a href="mailto:info@futureinvo.com"><FontAwesomeIcon icon={faEnvelope} /> info@futureinvo.com</a>
        <a href="tel:+917981107131"><FontAwesomeIcon icon={faPhone} /> 91+ 7981107131</a>
      </div>
    </div>
  </div>

  <div className="faq-footer-bottom">
    <p>&copy; All Copyright 2025 by Futureinvo IT Solutions</p>
    <p>Terms & Conditions</p>
    <p>Privacy Policy</p>
  </div>
</footer>



</div>








       </>
  )
}
