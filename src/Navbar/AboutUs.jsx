import React, { useState } from 'react';
import "./about.css";
import { faFacebookF, faTwitter, faInstagram, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faAngleRight, faEnvelope, faLocationDot, faPhone, faArrowRight, faAnglesDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// Import images
import footericon from "../Navbar/navbar-images/icon.png";
import bgimg from "./navbar-images/bgimg.png";
import user from "./why-choose/user.png";
import bag from "./why-choose/bag.png";
import time from "./why-choose/time.png";
import calculator from "./why-choose/calculator.png";
import notes from "./why-choose/notes.png";
import { Link } from "react-router-dom";


export default function AboutUs() {
  const faqData = [
    { question: "What type of IT consulting services Do You Offer?", answer: "We provide strategic IT consulting, including technology assessments, system integration, and IT strategy development, tailored to meet your business needs." },
    { question: "What is Your Approach To Web Design?", answer: "Our approach focuses on creating user-friendly, visually appealing designs that reflect your brand identity while ensuring optimal user experience and responsiveness across devices." },
    { question: "Do You Develop Apps For Both Android And iOS?", answer: "Yes, we create cross-platform mobile applications tailored for both iOS and Android, ensuring a seamless experience for users on any device." },
    { question: "What Training Programs Does Future Invo Sol Offer?", answer: "We offer specialized training in digital marketing, including our AI Enhanced Digital Marketing Course, alongside training modules in web development, ERP systems, and IT product development." },
    { question: "What Digital Marketing Service Do You Provide?", answer: "Our digital marketing services include SEO, social media marketing, content marketing, and PPC advertising, all designed to enhance your online presence and drive traffic to your business." },
    { question: "How can I Enroll In A Training Program At Future Invo Solutions?", answer: "You can sign up through our website or contact our support team for assistance. We'll guide you through the process and answer any questions about course details or enrollment steps." },
    { question: "What Technologies Do You Use For Web Development?", answer: "We utilize a range of technologies, including HTML, CSS, JavaScript, and popular frameworks like React and Angular, to build robust, scalable, and secure websites." },
    { question: "How Is Future Invo Solutions Different From Other Coaching Centers?", answer: "At Future Invo IT Solutions, you're not just learning theory—you're training with a digital marketing agency actively working in the industry. Our courses are led by industry experts and focus on hands-on, real-world experience, including live projects and advanced AI-driven tools. Unlike other centers, we offer internships within our digital marketing course, allowing students to gain practical experience that enhances both their skills and employability in today's competitive job market." },
    { question: "Are There Any Internship Opportunities Available During The Digital Marketing Course?", answer: "Yes, students begin 3 Months internships from the fourth month of the program, allowing them to gain practical experience and apply their learning in real-world scenarios." },
    { question: "How can I Enroll In A Training Program At Future Invo Solutions?", answer: "You can sign up through our website or contact our support team for assistance. We'll guide you through the process and answer any questions about course details or enrollment steps." },
    { question: "What Technologies Do You Use For Web Development?", answer: "We utilize a range of technologies, including HTML, CSS, JavaScript, and popular frameworks like React and Angular, to build robust, scalable, and secure websites." },
    { question: "How Is Future Invo Solutions Different From Other Coaching Centers?", answer: "At Future Invo IT Solutions, you're not just learning theory—you're training with a digital marketing agency actively working in the industry. Our courses are led by industry experts and focus on hands-on, real-world experience, including live projects and advanced AI-driven tools. Unlike other centers, we offer internships within our digital marketing course, allowing students to gain practical experience that enhances both their skills and employability in today's competitive job market." },
    { question: "Are There Any Internship Opportunities Available During The Digital Marketing Course?", answer: "Yes, students begin 3 Months internships from the fourth month of the program, allowing them to gain practical experience and apply their learning in real-world scenarios." },
    { question: "Does Future Invo Provide services remotely, on-site, or both?", answer: "We provide services both remotely and on-site, based on client needs and project requirements." },
    { question: "Does Future Invo Provide services remotely, on-site, or both?", answer: "We provide services both remotely and on-site, based on client needs and project requirements." }
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
    <div className="aboutPage">
      {/* FAQ Section */}
      <section className="faqSection">
        {/* Floating decorative elements */}
        <div className="floatingElement"></div>
        <div className="floatingElement"></div>
        <div className="floatingElement"></div>
        
        <div className="faqHeader">
          <h1>FAQs</h1>
          <h2>What's on your mind? Just ask us!</h2>
        </div>
        <div className="faqList">
          {faqData.map((item, index) => (
            <div key={index} className="faqItem">
              <p onClick={() => toggleFAQ(index)} className="faqQuestion">
                {item.question} <FontAwesomeIcon icon={faAnglesDown} className="faqIcon" />
              </p>
              {openIndex === index && (
                <p className="faqAnswer">{item.answer}</p>
              )}
            </div>
          ))}
        </div>
        <div className="faqBackgroundImage">
          {/* <img src={backgroundImage} alt="Background" /> */}
        </div>
      </section>

          </div>


      {/* Features Section */}
      <section className="featuresSection">
        <div className="featuresHeader">
          <h2>Why Choose Us?</h2>
          <p>Your trusted partner for cutting-edge IT Solutions and digital transformation</p>
        </div>
       
      <div className="featuresGrid">
  <div className="featureCard blueBorder">
    <img src={user} alt="User Icon" />
    <h3>Extensive IT Expertise</h3>
    <p>Access to a team of skilled and certified professionals across technologies like Node.js, React.js, AWS, Azure, and more.</p>
  </div>

  <div className="featureCard greenBorder">
    <img src={bag} alt="Bag Icon" />
    <h3>Flexible Engagement Models</h3>
    <p>Contract, Hire on contact, contract-to-hire, full-time, or offshore/on-site as per your project needs.</p>
  </div>

  <div className="featureCard pinkBorder">
    <img src={time} alt="Time Icon" />
    <h3>Quick Turnaround</h3>
    <p>Fast onboarding and rapid project delivery to keep your business ahead.</p>
  </div>

  <div className="featureCard darkGreenBorder">
    <img src={calculator} alt="Calculator Icon" />
    <h3>Cross-Industry Experience</h3>
    <p>Proven success across IT consulting, cloud services, digital marketing, and enterprise solutions.</p>
  </div>

  <div className="featureCard redBorder">
    <img src={notes} alt="Notes Icon" />
    <h3>SLA-Driven Delivery</h3>
    <p>Dedicated account management, transparent processes, and efficient digital solutions.</p>
  </div>


  
</div>

      </section>



      {/* Footer Section */}
<footer className="faq-footer-container">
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


      </>
  )
}