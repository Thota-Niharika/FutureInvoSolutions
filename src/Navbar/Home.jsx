import React, { useRef,useState } from "react";
import "./cssfiles/Home.css"
// import img1 from "../firstpage-images/img1.png"
// import img66 from "../firstpage-images/img66.png"

// import img2 from "../firstpage-images/img2.png"
import img77 from "../firstpage-images/img77.png"
import img55 from "../firstpage-images/img55.png"



import img3 from "../block1-images/img3.jpg"
import img4 from "../block1-images/img4.jpeg"
import img5 from "../block1-images/img5.png";
import img6 from "../block1-images/img6.png"


import it from "../saervice-images/it.png"
import digital from "../saervice-images/digital.png"
import web from "../saervice-images/web.png"
import app from "../saervice-images/app.png"
import develop from "../saervice-images/develop.png"

import friends from "../saervice-images/friends.jpg";
import man from "../saervice-images/man.png";
import footericon from "../Navbar/navbar-images/icon.png"
import { faFacebookF, faTwitter, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faAngleRight, faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import { faEnvelope, faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";


import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAnglesDown } from "@fortawesome/free-solid-svg-icons";

import user from "./why-choose/user.png"
import bag from "./why-choose/bag.png";
import time from "./why-choose/time.png";
import calculator from "./why-choose/calculator.png";
import notes from "./why-choose/notes.png"

export default function Home() {
       const testimonialRef = useRef(null);

       const handleScrollRight = () => {
         if (testimonialRef.current) {
           const boxWidth = 410;  
           testimonialRef.current.scrollBy({
             left: boxWidth,
             behavior: "smooth",
           });
         }
       };

       const handleScrollLeft = () => {
         if (testimonialRef.current) {
           const boxWidth = 410;
           testimonialRef.current.scrollBy({
             left: -boxWidth,
             behavior: "smooth",
           });
         }
       };




       const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "", 
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone" && value.length > 10) return;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone) {
      alert("⚠️ Please fill in all fields before submitting!");
      return;
    }

    if (formData.phone.length !== 10) {
      alert("⚠️ Phone number must be exactly 10 digits!");
      return;
    }

    localStorage.setItem("contactFormData", JSON.stringify(formData));
    alert("✅ Your data has been saved successfully!");

    setFormData({
      name: "",
      email: "",
      phone: "",
    });
  };








  const faqData = [
    { question: "What type of IT consulting services Do You Offer?", answer: "We provide strategic IT consulting, including technology assessments, system integration, and IT strategy development,tailored to meet your business needs" },
    { question: "What is Your Approach To Web Design?", answer: "Our approach focuses on creating user-friendly, visually appealing designs that reflect your brand identity while ensuring optimal user experience and responsiveness across devices." },
    { question: "Do You Develop Apps For Both Android And iOS?", answer: "Yes, we create cross-platform mobile applications tailored for both iOS and Android, ensuring a seamless experience for users on any device." },
    { question: "What Training Programs Does Future Invo Sol Offer?", answer: "We offer specialized training in digital marketing, including our Al Enhanced Digital Marketing Course, alongside training modules in web development, ERP systems, and IT product development." },
    { question: "What Digital Marketing Service Do You Provide?", answer: "Our digital marketing services include SEO, social media marketing, content marketing, and PPC advertising, all designed to enhance your online presence and drive traffic to your business. 40 mini" },
    { question: "How can I Enroll In A Training Program At Future Invo Solutions?", answer: "You can sign up through our website or contact our support team for assistance. We'll guide you through the process and answer any questions about course details or enrollment steps." },
    { question: "What Technologies Do You Use For Web Development?", answer: "We utilize a range of technologies, including HTML, CSS, JavaScript, and popular frameworks like React and Angular, to build robust, scalable, and secure websites." },
    { question: "How Is Future Invo Solutions Different From Other Coaching Centers?", answer: "At InfoZ IT Solutions, you're not just learning theory-you're training with a digital marketing agency actively working in the industry. Our courses are led by industry experts and focus on hands-on, real-world experience, including live projects and advanced Al-driven tools. Unlike other centers, we offer internships within our digital marketing course, allowing students to gain practical experience that enhances both their skills and employability in today's competitive job market." },
    { question: "Are There Any Internship Opportunities Available During The Digital Marketing Course?", answer: "Yes, students begin 3 Months internships from the fourth month of the program, allowing them to gain practical experience and apply their learning in real-world scenarios." },
    { question: "Does Future Invo Provide services remotely, on-site, or both?", answer: "We provide services both remotely and on-site, based on client needs and project requirements." },
     { question: "How can I Enroll In A Training Program At Future Invo Solutions?", answer: "You can sign up through our website or contact our support team for assistance. We'll guide you through the process and answer any questions about course details or enrollment steps." },
    { question: "What Technologies Do You Use For Web Development?", answer: "We utilize a range of technologies, including HTML, CSS, JavaScript, and popular frameworks like React and Angular, to build robust, scalable, and secure websites." },
    { question: "How Is Future Invo Solutions Different From Other Coaching Centers?", answer: "At InfoZ IT Solutions, you're not just learning theory-you're training with a digital marketing agency actively working in the industry. Our courses are led by industry experts and focus on hands-on, real-world experience, including live projects and advanced Al-driven tools. Unlike other centers, we offer internships within our digital marketing course, allowing students to gain practical experience that enhances both their skills and employability in today's competitive job market." },
    { question: "Are There Any Internship Opportunities Available During The Digital Marketing Course?", answer: "Yes, students begin 3 Months internships from the fourth month of the program, allowing them to gain practical experience and apply their learning in real-world scenarios." },
    { question: "Does Future Invo Provide services remotely, on-site, or both?", answer: "We provide services both remotely and on-site, based on client needs and project requirements." }
  ];
  

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };


 const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleExplore = () => {
    setLoading(true);
    setTimeout(() => {
      navigate("/Faq");
    }, 1500); // Simulated delay
  };

  return (

<>
{/* HERO SECTION */}
<div className="mainn">
<div className="hero">

  {/* ✨ FLOATING BACKGROUND OBJECTS (NEW) */}
  <div className="floating-objects">
    <span></span>
    <span></span>
    <span></span>
    <span></span>
    <span></span>
  </div>

  <div className="hero-inner">

    <div className="hero-left">
      <p className="tagline">
        <button className="toggle-btn"></button>
Businesses with AI & IT Services      </p>

      <h1 className="hero-title">
        Futureinvo IT Solutions – Transforming  <br />
        Digital Future with AI & IT Excellence
      </h1>

      <p className="hero-text">
       At Future Invo Solutions, we help businesses grow smarter and faster with modern AI & IT services that enhance performance, automate processes,
        and power digital transformation. Our mission is to deliver technology that creates real business value—through innovation, intelligence, and IT excellence.
      </p>

      {/* <p className="hero-text">
        We help future-proof your business and drive meaningful transformation. With a team of experienced professionals, 
        we're here to guide your journey every step of the way—making your digital goals not just possible, but unstoppable.
      </p> */}

     
      <button onClick={handleExplore}  className="hero-btn" >
        Explore More <FontAwesomeIcon icon={faArrowRight} />
      </button>
    </div>

    <div className="hero-right">
      <img src={img55} className="blob" loading="lazy" />
      <img src={img77} className="man" loading="lazy" />
    </div>

  </div>

  {/* Slider */}
  <div className="word-slider">
    <div className="word-track">
      <span>Digital Marketing *</span>
      <span>Web Development *</span>
      <span>App Development *</span>
      <span>Trainings *</span>
            <span>Application Development *</span>
      <span>IT Consulting *</span>
      <span>Digital Marketing *</span>
      <span>Web Development *</span>
      <span>App Development *</span>
      <span>Trainings *</span>
            <span>Application Development *</span>
      <span>IT Consulting *</span>

    </div>
  </div>

</div>





// {/* =========================  
      BLOCK 1 (ABOUT US)  
========================= */}
<section className="block1-wrapper">

  <div className="block1">

    {/* LEFT IMAGE */}
    <div className="block1-image" >
      <img src={img3} alt="About Us"  loading="lazy"/>
    </div>

    {/* RIGHT CONTENT PANEL */}
    <div className="block1-content">

      {/* 🔥 BACKGROUND ANIMATIONS */}
      <div className="block1-bg-animations"></div>
      <div className="block1-rings"></div>

      {/* Floating Dots */}
      <div className="block1-dot dot1"></div>
      <div className="block1-dot dot2"></div>
      <div className="block1-dot dot3"></div>
      <div className="block1-dot dot4"></div>

      {/* Floating ORB */}
      <div className="block1-orb"></div>

      {/* LABEL */}
      <h3 className="block1-tag">ABOUT US</h3>

      {/* HEADING */}
      <h2 className="block1-heading">
        Empowering Digital Growth <br />
       With <span>AI & IT Services
</span>
      </h2>
<h3>Smart AI Solutions for Modern Businesses</h3>
      {/* PARAGRAPH */}
      <p className="block1-text">
       Artificial Intelligence is reshaping how companies operate, and we help you stay ahead with powerful AI solutions. Our team builds custom automation systems, machine learning models, chatbots, analytics tools, and AI-driven business applications.
 These solutions help you:<br></br>
 – Reduce operational costs<br></br>
 – Improve customer experience<br></br>
 – Make smarter data-driven decisions<br></br>
 – Automate repetitive work<br></br>
 With our AI expertise, your business becomes more efficient, accurate, and future-ready.
        <br /><br />
        <h3>Intelligent Automation for Efficiency
</h3>
       We design automation workflows that eliminate unnecessary manual tasks. This allows your team to focus on what matters most—business growth, customer engagement, and value creation.

      </p>

      {/* VISION + MISSION ROW */}
      <div className="block1-bottom">

        {/* Vision */}
        <div className="block1-item">
          <div className="block1-icon">
            <img src={img5} alt="vision" loading="lazy" />
          </div>
          <div>
            <h4>Vision</h4>
            <p>Innovating Features <br /> Through Technology</p>
          </div>
        </div>

        {/* Mission */}
        <div className="block1-item">
          <div className="block1-icon">
            <img src={img6} alt="mission" loading="lazy" />
          </div>
          <div>
            <h4>Mission</h4>
            <p>Empowering with <br /> Digital Solutions</p>
          </div>
        </div>

      </div>

    </div>
  </div>

</section>








{/* ================= BLOCK 2 : BRAND TRUST US ================= */}

<div className="block2">
    <i id="i1"></i>

    <h2>Brand Trust Us</h2>

    <i id="i2"></i>

    <div className="names-scroll">
        <em>Swgruha Sweets</em>
        <em>Branic</em>
        <em>Aravind Realtors</em>
        <em>Akshaya Chits</em>
        <em>Flexi Works</em>
        <em>Navajyothi</em>
        <em>And many more</em>

        <em>Swgruha Sweets</em>
        <em>Branic</em>
        <em>Aravind Realtors</em>
        <em>Akshaya Chits</em>
        <em>Flexi Works</em>
        <em>Navajyothi</em>
        <em>And many more</em>
    </div>
</div> 




{/* ============================
      BLOCK 3 : OUR SERVICES
============================= */}



<section className="block3">
  <div className="block3-floating">
    <span></span>
    <span></span>
    <span></span>
  </div>

  {/* FIXED WIDTH WRAPPER */}
  <div className="block3-inner">

    {/* Section Title */}
    <div className="block3-heading">
      <h2 className="block3-subtitle">Complete IT Services</h2>
      <h3 className="block3-title"> for Every Business need</h3>
    </div>

    {/* Services Grid */}
    <div className="block3-grid">

     
      {/* Web Development */}
      <div className="service-card">
        <div className="service-icon">
          <img src={develop} alt="Web Development" loading="lazy" />
        </div>
        <h3>Web Development & Digital Platforms</h3>
        <p>
         We build high-performance websites, enterprise portals, web applications, 
         and SaaS platforms with modern UI/UX and scalable architecture
        </p>

        <Link to="/WebDevelopmentService">
          <button className="service-btn">
            View More <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </Link>
      </div>

      <div className="service-card">
        <div className="service-icon">
          <img src={web} alt="Web Design" loading="lazy" />
        </div>
        <h3>Digital Marketing & SEO</h3>
        <p>
       Our digital marketing experts help your business grow online through SEO, lead 
       generation, social media marketing, and branding strategies.

        </p>

        <Link to="/DigitalMarket">
          <button className="service-btn">
            View More <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </Link>
      </div>

      <div className="service-card">
        <div className="service-icon">
          <img src={app} alt="App Development" loading="lazy" />
        </div>
        <h3>App Development</h3>
        <p>
          We develop innovative mobile applications with performance-driven 
          features and flawless user experience.
        </p>

        <Link to="/MobileApplications">
          <button className="service-btn">
            View More <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </Link>
      </div>

      {/* Digital Marketing */}
      <div className="service-card">
        <div className="service-icon">
          <img src={digital} alt="Digital Marketing" loading="lazy"/>
        </div>
        <h3>Cybersecurity & IT Infrastructure</h3>
        <p>
         Security is a top priority. Our cybersecurity services include threat prevention, risk assessment, firewall setup, 
         server protection, and continuous monitoring. Your business stays safe from digital threats.
        </p>

        <Link to="/DigitalMarket">
          <button className="service-btn">
            View More <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </Link>
      </div>

     

    </div>
  </div>
</section>





<section className="block3-4">
  <div className="block3-floating">
    <span></span>
    <span></span>
    <span></span>
  </div>

  {/* FIXED WIDTH WRAPPER */}
  <div className="block3-inner">

    {/* Section Title */}
    <div className="block3-heading">
      <h2 className="block3-subtitle">Cloud and  DevOps Services</h2>
      <h3 className="block3-title">for Seamleass Operations</h3>
    </div>

    {/* Services Grid */}
    <div className="block3-grid">

     
      {/* Web Development */}
      <div className="service-card">
        <div className="service-icon">
          <img src={develop} alt="Web Development" loading="lazy" />
        </div>
        <h3>Cloud Migration & Optimization</h3>
        <p>
         We help businesses move to cloud platforms like AWS, Azure, and Google Cloud 
         with zero downtime. Cloud migration improves speed, reliability, and cost-efficiency.

        </p>

        <Link to="/Csda">
          <button className="service-btn">
            View More <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </Link>
      </div>

      {/* Web Design */}
      <div className="service-card">
        <div className="service-icon">
          <img src={web} alt="Web Design" loading="lazy" />
        </div>
        <h3>DevOps Automation & CI/CD Pipelines</h3>
        <p>
         Our DevOps engineers automate deployments, testing, monitoring,
          and scaling. With CI/CD pipelines, your updates are faster, error-free, and consistent.
        </p>

        <Link to="/Csda">
          <button className="service-btn">
            View More <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </Link>
      </div>

      {/* App Development */}
      <div className="service-card">
        <div className="service-icon">
          <img src={app} alt="App Development" loading="lazy" />
        </div>
        <h3>Containerization with Docker & Kubernetes</h3>
        <p>
          We design microservices architectures and containerized
           environments that improve application performance and scalability.

        </p>

        <Link to="/Csda">
          <button className="service-btn">
            View More <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </Link>
      </div>

     
     

    </div>
  </div>
</section>








<section className="block3-5">
  <div className="block3-floating">
    <span></span>
    <span></span>
    <span></span>
  </div>

  {/* FIXED WIDTH WRAPPER */}
  <div className="block3-inner">

    {/* Section Title */}
    <div className="block3-heading">
      <h2 className="block3-subtitle">Data Science and & Big Data Insights</h2>
      {/* <h3 className="block3-title">Data Science and & Big Data Insights</h3> */}
    </div>

    {/* Services Grid */}
    <div className="block3-grid">

     
      {/* Web Development */}
      <div className="service-card">
        <div className="service-icon">
          <img src={develop} alt="Web Development" loading="lazy" />
        </div>
        <h3>Business Analytics & Intelligence</h3>
        <p>
         We convert raw data into meaningful insights using dashboards, reporting tools, and analytics platforms.

        </p>

        <Link to="/BusinessToolsService">
          <button className="service-btn">
            View More <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </Link>
      </div>

      {/* Web Design */}
      <div className="service-card">
        <div className="service-icon">
          <img src={web} alt="Web Design" loading="lazy" />
        </div>
        <h3> Predictive Modeling & Forecasting</h3>
        <p>
          Our predictive systems help businesses plan better and make accurate decisions for the future.

        </p>

        <Link to="/BusinessToolsService">
          <button className="service-btn">
            View More <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </Link>
      </div>

     
     
     

    </div>
  </div>
</section>





<section className="block3-6">
  <div className="block3-floating">
    <span></span>
    <span></span>
    <span></span>
  </div>

  {/* FIXED WIDTH WRAPPER */}
  <div className="block3-inner">

    {/* Section Title */}
    <div className="block3-heading">
      <h2 className="block3-subtitle"> Full-Stack Development for Powerful Digital Products</h2>
      {/* <h3 className="block3-title">Data Science and & Big Data Insights</h3> */}
    </div>

    {/* Services Grid */}
    <div className="block3-grid">

     
      {/* Web Development */}
      <div className="service-card">
        <div className="service-icon">
          <img src={develop} alt="Web Development" loading="lazy" />
        </div>
        <h3> Scalable and Secure Solutions</h3>
        <p>
        From backend development to frontend design, we create complete digital platforms that are built for speed, reliability, and growth.
        </p>

        <Link to="/WebDevelopmentService">
          <button className="service-btn">
            View More <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </Link>
      </div>

      {/* Web Design */}
      <div className="service-card">
        <div className="service-icon">
          <img src={web} alt="Web Design" loading="lazy" />
        </div>
        <h3>Custom SaaS Product Development</h3>
        <p>
         We help you build SaaS applications that can serve thousands of users with smooth performance and intuitive interfaces.
        </p>

        <Link to="/WebDesign">
          <button className="service-btn">
            View More <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </Link>
        
        
      </div>
     
      
      

     
     
     

    </div>
  </div>
</section>















{/* ============================
      BLOCK 8 : WHY CHOOSE US
================================ */}




<section className="block8">

  <div className="block8-dots"></div>

  <div className="block8-light"></div>

  <div className="block8-particles">
    <span></span>
    <span></span>
    <span></span>
    <span></span>
    <span></span>
  </div>

  <div className="block8-inner">

    <h2 className="block8-title">Why Choose Us?</h2>
    <h2 className="block8-subtitle">
      Your trusted partner for cutting-edge IT solutions and digital transformation
    </h2>

    <div className="block8-cards">

      <div className="block8-card blue-card">
        <img src={user} className="card-icon" alt="Icon" loading="lazy" />
        <h3>Extensive IT Expertise</h3>
        <p>
          Access to skilled and certified professionals across technologies like
          Node.js, React.js, AWS, Azure, and more.
        </p>
      </div>

      <div className="block8-card green-card">
        <img src={bag} className="card-icon" alt="Icon" loading="lazy" />
        <h3>Flexible Engagement Models</h3>
        <p>
          Contract, hire-on-contract, contract-to-hire, full-time,
          or offshore/on-site as per your project needs.
        </p>
      </div>

      <div className="block8-card pink-card">
        <img src={time} className="card-icon" alt="Icon" loading="lazy"/>
        <h3>Quick Turnaround</h3>
        <p>
          Fast onboarding and rapid delivery to help your business stay ahead.
        </p>
      </div>

      <div className="block8-card darkgreen-card">
        <img src={calculator} className="card-icon" alt="Icon" loading="lazy" />
        <h3>Cross-Industry Experience</h3>
        <p>
          Proven success across IT consulting, cloud services,
          digital marketing, and enterprise solutions.
        </p>
      </div>

      <div className="block8-card red-card">
        <img src={notes} className="card-icon" alt="Icon" loading="lazy" />
        <h3>SLA-Driven Delivery</h3>
        <p>
          Dedicated account management, transparent processes,
          and efficient digital solutions.
        </p>
      </div>

    </div>

  </div>

</section>

<section className="contactSection">

  <div className="floating-particles">
    <span className="particle" style={{ top: "80%", left: "10%" }}></span>
    <span className="particle" style={{ top: "70%", left: "40%" }}></span>
    <span className="particle" style={{ top: "90%", left: "70%" }}></span>
    <span className="particle" style={{ top: "85%", left: "20%" }}></span>
    <span className="particle" style={{ top: "75%", left: "85%" }}></span>
  </div>

  <div className="contactWrapper">

    <div className="contactLeft">

      
      <div className="shape cube"></div>
      <div className="shape blob"></div>
      <div className="shape diamond"></div>

      <img src={man} alt="contact" loading="lazy" />
    </div>

    <div className="contactRight">
      <h2>Talk To Our Experts</h2>

      <form onSubmit={handleSubmit}>

        <div className="inputBox">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div className="inputBox">
          <label>Phone:</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            maxLength="10"
            pattern="[0-9]{10}"
          />
        </div>

        <div className="inputBox">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <button className="submitBtn">Submit</button>
      </form>
    </div>

  </div>
</section> 





<section className="testimonials">
  <h2 className="testi-title">What Our Clients Say</h2>
  <div className="testi-wrapper">
    <button className="testi-btn left" onClick={handleScrollLeft}>
      <FontAwesomeIcon icon={faArrowLeft} />
    </button>
    <div className="testi-track" ref={testimonialRef}>
      {[
        {
          text: "Future Invo IT Solutions transformed our digital presence. Their team understood our needs and delivered beyond expectations.",
          name: "Rajesh Kumar",
          role: "Founder, TechWave Solutions"
        },
        {
          text: "Their solutions increased our operational efficiency and boosted customer engagement significantly.",
          name: "Sneha Reddy",
          role: "CEO, GreenLeaf Enterprises"
        },
        {
          text: "From website development to digital marketing, Future Invo provided end-to-end solutions. Highly responsive team!",
          name: "Priya Menon",
          role: "Owner, Bloom Boutique"
        },
        {
          text: "Their IT strategy consulting helped streamline our processes with excellent efficiency.",
          name: "Vikram Singh",
          role: "Co-Founder, Quantum Tech Labs"
        },
        {
          text: "Their creative solutions gave our brand a modern and professional look.",
          name: "Anjali Kapoor",
          role: "Founder, StyleHive"
        },
        {
          text: "Future Invo modernized our systems, and improved workflow drastically.",
          name: "Rohan Mehta",
          role: "CEO, UrbanEdge Realty"
        },
        {
          text: "Exceptional service! Always available to support and guide us.",
          name: "Divya Iyer",
          role: "Owner, HealthBites Cafe"
        },
        {
          text: "Their digital transformation expertise was outstanding.",
          name: "Karan Varma",
          role: "Partner, Apex Consultancies"
        },
        {
          text: "They delivered creative solutions tailored to our educational platform.",
          name: "Shreya Nair",
          role: "Founder, EduSmart Academy"
        },
        {
          text: "They delivered creative solutions tailored to our educational platform.",
          name: "Shreya Nair",
          role: "Founder, EduSmart Academy"
        },
        {
          text: "They delivered creative solutions tailored to our educational platform.",
          name: "Shreya Nair",
          role: "Founder, EduSmart Academy"
        },
        {
          text: "They delivered creative solutions tailored to our educational platform.",
          name: "Shreya Nair",
          role: "Founder, EduSmart Academy"
        },
        {
          text: "They delivered creative solutions tailored to our educational platform.",
          name: "Shreya Nair",
          role: "Founder, EduSmart Academy"
        },
        {
          text: "They delivered creative solutions tailored to our educational platform.",
          name: "Shreya Nair",
          role: "Founder, EduSmart Academy"
        },
        {
          text: "They delivered creative solutions tailored to our educational platform.",
          name: "Shreya Nair",
          role: "Founder, EduSmart Academy"
        }
      ].map((item, index) => (
        <div className="testi-card" key={index}>
          <div className="testi-rating">
            <span className="star"></span>
            <span className="star"></span>
            <span className="star"></span>
            <span className="star"></span>
            <span className="star"></span>
          </div>
          <p className="testi-text">“{item.text}”</p>
          <h3 className="testi-name">{item.name}</h3>
          <p className="testi-role">{item.role}</p>
        </div>
      ))}
    </div>
    <button className="testi-btn right" onClick={handleScrollRight}>
      <FontAwesomeIcon icon={faArrowRight} />
    </button>
  </div>
</section>














<div className="block7">

  <h2 id="business">
    Keep Your Business Safe & <br />
    Ensure High Availability
  </h2>

  <div className="faq-grid">

    {faqData.map((item, index) => (
      <div
        key={index}
        className={`faq-card ${openIndex === index ? "open" : ""}`}
        onClick={() => toggleFAQ(index)}
      >
        <div className="faq-question">
          <span>{item.question}</span>
          <FontAwesomeIcon icon={faAnglesDown} className="faq-icon" />
        </div>

        {openIndex === index && (
          <div className="faq-answer">{item.answer}</div>
        )}
      </div>
    ))}

  </div>

</div>

<div className="footer">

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

<div className="last-line">
  <i>© 2025 Futureinvo IT Solutions</i>
  <i>Terms & Conditions</i>
  <i>Privacy Policy</i>
</div>




</div>

</>





  )
}