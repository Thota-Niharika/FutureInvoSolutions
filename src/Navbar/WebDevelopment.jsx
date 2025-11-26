import React,{useState} from 'react'
import "./Training.css"
import one from "./trainingImages/Training-one.png"
import two from "./trainingImages/webdevone.png"
import three from "./trainingImages/webdev2.png"
import four from "./trainingImages/webdev3.png"

import first from "./Training-box-images/firstt.png";
import second from "./Training-box-images/secondd.png"
import third from "./Training-box-images/third.png"
import fourth from "./Training-box-images/fourth.png"
import fifth from "./Training-box-images/fifth.png";
import sixth from "./Training-box-images/sixth.png";
import seventh from "./Training-box-images/seventh.png";
import eighth from "./Training-box-images/eighth.png";
import nineth from "./Training-box-images/nineth.png";

import { faVolumeHigh } from "@fortawesome/free-solid-svg-icons";

import footericon from "../Navbar/navbar-images/icon.png"
import { faFacebookF, faTwitter, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";

import head3 from "./trainingImages/head3.png"

import { faEnvelope, faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";

import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAnglesDown } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";


import placementone from "./placement-support-images/placement-one.png";
import placementtwo from "./placement-support-images/placement-two.png";
import placementthree from "./placement-support-images/placement-three.png"
import placementfour from "./placement-support-images/placement-four.png";
import placementfive from "./placement-support-images/placement-five.png";
import placementsix from "./placement-support-images/placement-six.jpg"
import bgimg from "./navbar-images/bgimg.png"

export default function WebDevelopment() {

  
   const [formData, setFormData] = useState({
      name: "",
      email: "",
      mobile: "",
      city: "",
      occupation: "",
      message: "",
    });
    
  
    // 2️⃣ Handle input changes
    const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    };
  
    // 3️⃣ Handle form submission
    const handleSubmit = (e) => {
      e.preventDefault();
  
      // Check for empty fields
      if (
        !formData.name ||
        !formData.email ||
        !formData.mobile ||
        !formData.city ||
        !formData.occupation ||
        !formData.message
      ) {
        alert("⚠️ Please fill in all fields before submitting!");
        return;
      }
  
      // Store in localStorage
      localStorage.setItem("contactFormData", JSON.stringify(formData));
      alert("✅ Your data has been saved successfully!");
  
      // Reset the form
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
    <>
   <div className="digital-marketing-wrapper">

  {/* HERO SECTION */}
  <section className="dm-hero-section">
    <div className="dm-hero-text">
      <h1>Next-Gen Web<br />Developer with AI</h1>
      <p>
        Our AI Enhanced Web Development Course trains you to use advanced AI tools 
        and modern development practices to build efficient, scalable, and user-friendly
        websites. Learn to create responsive designs, automate repetitive coding tasks,
        and optimize website performance using AI-powered tools.
      </p>
    </div>

    <div className="dm-hero-image">
      {/* <img src={bgimg} alt="Web Dev" /> */}
      <img src={head3}/>
    </div>
  </section>
</div>


{/* ============================================
      SECTION 2 – TRANSFORMATION
============================================= */}
<div className="dm-change-wrapper">
  <div className="dm-change-text">
    <h1>Be the Web Developer Pro @ 6 Months!</h1>
    <p>Ready to conquer the world of Web Development! Our best Web Development course in Hyderabad is a comprehensive journey designed to equip you with advanced coding, design, and development skills that set you apart in this competitive field. Over 6 months of in-depth training, you'll explore cutting-edge web development technologies
             while gaining expert insights from industry professionals. Following this, a 3-month internship 
             allows you to apply your learning in real-world projects, ensuring you are job-ready, Whether
              you're a student or a working professional, this program provides the ultimate blend of theoretical mastery and practical experience for a successful career.
          </p>
  </div>

  <div className="dm-change-images">
    <img src={one} className="dm-img dm-img-one" />
    <img src={two} className="dm-img dm-img-two" />
  </div>
</div>


{/* ============================================
      SECTION 3 – COURSE HIGHLIGHTS
============================================= */}
<div className="dm-highlight-wrapper">

  {/* LEFT SIDE */}
  <div className="dm-highlight-left">
    <div className="dm-highlight-circle">
      <h2>06 Months Course</h2>
    </div>

    <h2 className="dm-text-digital">Web</h2>

    <img src={three} alt="Web Dev Main" className="dm-highlight-main-img" />

    <h2 className="dm-text-marketer">Developer</h2>
  </div>

  {/* RIGHT SIDE */}
  <div className="dm-highlight-right">

    <h2 className="dm-course-heading">Course Highlights</h2>

    <div className="dm-highlight-grid">

      <div className="dm-highlight-card">
        <img src={first} />
        <p>Learn with Best IT Company</p>
      </div>

      <div className="dm-highlight-card">
        <img src={second} />
        <p>3 Months Internship Certification</p>
      </div>

      <div className="dm-highlight-card">
        <img src={third} />
        <p>100% Practical Oriented Training</p>
      </div>

      <div className="dm-highlight-card">
        <img src={fourth} />
        <p>Website with your name valid for one year</p>
      </div>

      <div className="dm-highlight-card">
        <img src={fifth} />
        <p>Case Study Based Assessments</p>
      </div>

      <div className="dm-highlight-card">
        <img src={sixth} />
        <p>5 Exclusive job interviews</p>
      </div>
        <div className="dm-highlight-card">
                    <img src={seventh} />
                    <p>Module Level Certification</p>
                  </div>
      
                  <div className="dm-highlight-card">
                    <img src={eighth} />
                    <p>Assistance in Google & Meta Certification</p>
                  </div>

    </div>
  </div>
</div>


{/* ============================================
       SECTION 4 – CURRICULUM
============================================= */}
{/* ============================================
      SECTION 4 – CURRICULUM (WEB DEVELOPMENT)
============================================= */}
<div className="curr">
  <div className="curriculum">
    <h2>What Our Innovative Curriculum Covers?</h2>
    <h3>What You Learn is What You Get!</h3>
  </div>

  <div className="curriculum-boxes">

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Introduction to Web Development</h2>
      <p>
        Explore the core principles of web development and their relevance in
        today's digital landscape. Learn how to structure websites, create 
        responsive designs, and build user-friendly interfaces.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Web Development Fundamentals</h2>
      <p>
        Get an overview of web development fundamentals, including front-end 
        and backend technologies. Learn how to build responsive, user-friendly 
        websites and applications.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Web Development Overview</h2>
      <p>
        Understand the key elements of Web Development, from front-end design 
        to back-end functionality. Learn how website structure and performance 
        impact user experience and conversions.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Feature Research</h2>
      <p>
        Master the art of researching and selecting the right website 
        features and components. Learn how to plan and optimize site structure, 
        design elements, and functionality for the best user experience.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Website Optimization</h2>
      <p>
        Discover the role of website optimization in driving performance 
        and user engagement. Learn strategies to improve speed, responsiveness, 
        and visibility on the web.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Front-End Optimization</h2>
      <p>
        Learn the importance of optimizing front-end elements like layout, 
        design, and interactive components. Improve usability, performance, 
        and user experience.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Back-End Optimization</h2>
      <p>
        Explore how to enhance performance through back-end optimization, 
        server management, and database efficiency. Improve speed and reliability.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Interactive Web Features</h2>
      <p>
        Dive into interactive web elements like forms, dynamic content, and 
        buttons. Learn how to create engaging features for seamless user experiences.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Backend Development</h2>
      <p>
        Understand website architecture, server performance, and backend logic. 
        Learn to fix technical issues that impact speed and reliability.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Responsive Design</h2>
      <p>
        Learn to make websites adapt to any screen size. Explore techniques for 
        responsive design, adaptive layouts, grid systems, and accessibility.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Website Development Workflow</h2>
      <p>
        Learn complete web development flow — planning, designing, coding, testing, 
        deployment & optimization. Build real-world workflows.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Site Performance Tuning</h2>
      <p>
        Learn methods to improve loading speed, responsiveness, caching, and 
        user interaction for peak performance.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Cross-Platform Web Development</h2>
      <p>
        Learn to build websites compatible across multiple browsers, devices, 
        and operating systems with consistent performance.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Web Projects</h2>
      <p>
        Create, structure, and develop complete real-world projects with 
        interactive features, responsive layouts, and optimized performance.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Alternative Web Platforms</h2>
      <p>
        Explore development for alternative web systems, third-party 
        integrations, and cross-browser compatibility improvements.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Website Analytics & Monitoring</h2>
      <p>
        Learn to track website performance, user behavior, and feature usage. 
        Use analytics tools to measure KPIs and optimize site functions.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Web Development: An Introduction</h2>
      <p>
        Understand concepts from planning and structure to deployment. 
        Build functional, user-friendly websites with performance focus.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Workflow Automation</h2>
      <p>
        Automate development workflows — deployment, testing, error logging, 
        and project management using modern tools.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Development Workflow Strategy</h2>
      <p>
        Learn how to create effective development strategies, review projects, 
        analyze performance, and improve development pipelines.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Web Engagement Modules</h2>
      <p>
        Implement real-time communication features like chatbots and messaging. 
        Learn personalized engagement methods.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Project & Skills Showcase</h2>
      <p>
        Build a professional portfolio showcasing your projects, skills, and 
        development achievements.
      </p>
    </div>

  </div>

  

{/* ============================================
      SECTION 5 – PLACEMENT SUPPORT
============================================= */}
<div className="placement-wrapper">

  <div className="placement-left">
    <h2 className="placement-title">Placement Support</h2>
    <p className="placement-subtitle">
        Get assured job oppotunities from top companies with our pre-placement training program
    </p>

    <div className="placement-grid">

      <div className="placement-card">
        <img src={placementone} />
        <p>Career Guidance</p>
      </div>

      <div className="placement-card">
        <img src={placementtwo} />
        <p>Guest Lectures</p>
      </div>

      <div className="placement-card">
        <img src={placementthree} />
        <p>Resume Building</p>
      </div>

      <div className="placement-card">
        <img src={placementfour} />
        <p>Mock Interviews</p>
      </div>

      <div className="placement-card">
        <img src={placementfive} />
        <p>Job Ready Skill Training</p>
      </div>

      <div className="placement-card">
        <img src={placementsix} />
        <p>Trained by a Web Dev Agency</p>
      </div>

    </div>
  </div>

  <div className="placement-right">
    <img src={four} className="placement-image" />
  </div>
</div>


{/* ============================================
      SECTION 6 – GET STARTED + FORM
============================================= */}
<div className="get-started-wrapper">

  <div className="get-started-left">
    <h2 className="gs-title">Get Started</h2>

    <div className="gs-description">
     <p>Ready to elevate your digital marketing skills? Get in touch with us today! Fill out them form to access our detailed course
            package, including pricing, curriculum, and flexible learning options. Whether you're looking to kickstart your career or 
            advance your current skill set, out expert team is here to guide you every step of the way.

          </p>

      <ul className="gs-list">
        <li>Flexible Learning Schedules</li>
        <li>Personalized Career Guidance</li>
        <li>Lifetime Access to Materials</li>
      </ul>

      <div className="gs-extra">
        <h2>Don't Miss Out</h2>
       <p>
            Take the first step towards your Web Development journey now! join thousands of students and successful working professionals 
            who have transformed their careers with our best Web Development Program in Hyderabad. With live projects, case studies blended
            learning program , expert guidance, and flexible learning schedules we ensure you stay ahead in the fast-evolving world of  Web Development

          </p>
      </div>
    </div>
  </div>


  {/* FORM */}
  <div className="get-started-form">
    <h2 className="form-title">Apply For Upcoming Batches</h2>

    <form onSubmit={handleSubmit}>
      <label>Your Name *</label>
      <input type="text" name="name" value={formData.name} onChange={handleChange} />

      <label>Email Address *</label>
      <input type="email" name="email" value={formData.email} onChange={handleChange} />

      <label>Mobile Number *</label>
      <input type="number" name="mobile" value={formData.mobile} onChange={handleChange} />

      <label>City *</label>
      <input type="text" name="city" value={formData.city} onChange={handleChange} />

      <label>Occupation *</label>
      <input type="text" name="occupation" value={formData.occupation} onChange={handleChange} />

      <label>Message *</label>
      <input type="text" name="message" value={formData.message} onChange={handleChange} />

      <button className="submit-btn">Submit</button>
    </form>
  </div>

</div>


{/* ============================================
      SECTION 7 – FOOTER
============================================= */}
<div className="footer-training">

  <div className="footer-inner">

    <div className="footer-col footer-about">
      <img src={footericon} />
      <p>Join us to gain industry insights and hands-on experience.</p>

      <div className="icn">
        <a><FontAwesomeIcon icon={faFacebookF} /></a>
        <a><FontAwesomeIcon icon={faLinkedin} /></a>
        <a><FontAwesomeIcon icon={faInstagram} /></a>
      </div>
    </div>

    <div className="footer-col">
      <h3>Quick Links</h3>
      <Link to="/">Future Invo IT Solutions</Link>
      <Link to="/OurServicesPage">Our Services</Link>
      <Link to="/About">FAQ's</Link>
      <Link to="/Contact">Contact Us</Link>
      <Link to="/Trainings">Careers</Link>
    </div>

    <div className="footer-col">
      <h3>IT Services</h3>
      <Link to="/ItConsulting">IT Solutions</Link>
      <Link to="/WebDevelopment">Web Development</Link>
      <Link to="/MobileApplications">App Development</Link>
      <Link to="/Trainings">Trainings</Link>
    </div>

    <div className="footer-col">
      <h3>Contact Us</h3>
      <a><FontAwesomeIcon icon={faLocationDot} /> Hyderabad</a>
      <a><FontAwesomeIcon icon={faEnvelope} /> info@futureinvo.com</a>
      <a><FontAwesomeIcon icon={faPhone} /> +91 7981107131</a>
    </div>

  </div>
</div>

<div className="last-line-training">
  <i>© 2025 Futureinvo IT Solutions</i>
  <i>Terms & Conditions</i>
  <i>Privacy Policy</i>
</div>
</div>

</>
  )
}
