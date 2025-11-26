import React, { useState } from "react";
import "./Training.css";

import one from "./trainingImages/Training-one.png";
import two from "./trainingImages/datascienceone.png";
import three from "./trainingImages/datasciencetwo.png";
import four from "./trainingImages/datasciencethree.png";

import first from "./Training-box-images/firstt.png";
import second from "./Training-box-images/secondd.png";
import third from "./Training-box-images/third.png";
import fourthImg from "./Training-box-images/fourth.png";
import fifth from "./Training-box-images/fifth.png";
import sixth from "./Training-box-images/sixth.png";
import seventh from "./Training-box-images/seventh.png";
import eighth from "./Training-box-images/eighth.png";
import nineth from "./Training-box-images/nineth.png";



import head2 from "./trainingImages/head2.png"


import placementone from "./placement-support-images/placement-one.png";
import placementtwo from "./placement-support-images/placement-two.png";
import placementthree from "./placement-support-images/placement-three.png";
import placementfour from "./placement-support-images/placement-four.png";
import placementfive from "./placement-support-images/placement-five.png";
import placementsix from "./placement-support-images/placement-six.jpg";

import footericon from "../Navbar/navbar-images/icon.png";
import { Link } from "react-router-dom";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faVolumeHigh,
  faPhone,
  faEnvelope,
  faLocationDot,
  faAngleRight,
} from "@fortawesome/free-solid-svg-icons";

import {
  faFacebookF,
  faInstagram,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";

export default function Datascience() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    city: "",
    occupation: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.mobile ||
      !formData.city ||
      !formData.occupation ||
      !formData.message
    ) {
      alert("⚠️ Please fill all required fields!");
      return;
    }

    localStorage.setItem("contactFormData", JSON.stringify(formData));
    alert("✅ Your data has been saved!");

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
      {/* ==============================
          HERO SECTION
      =============================== */}
      <div className="digital-marketing-wrapper">
        <section className="dm-hero-section">
          <div className="dm-hero-text">
            <h1>AI Enhanced Data<br />Science Course</h1>
            <p>
              Our AI Enhanced Data Science Course trains you to harness advanced AI tools
              to unlock insights, analyze patterns, automate workflows, and make
              data-driven decisions. Step into the future where intelligence meets
              innovation.
            </p>
          </div>

          <div className="dm-hero-image">
            <img src={head2}/>
          </div>
        </section>
      </div>

      {/* ==============================
          CHANGE SECTION
      =============================== */}
      <div className="dm-change-wrapper">
        <div className="dm-change-text">
          <h1>Be the Data Change Maker @ 6 Months!</h1>
          <p>Ready to conquer the world of Data Science! our best Data Science course in Hyderabad is a comprehensive journey designed to equip you with
            advanced skills that set you part in this competitive field. Over 6 months of in depth training,you will explore cutting-edge Data Science
            techniques while gaining expert insights from industry leaders.Following this, a 3-months internship allows you to apply your learning in real-world 
            settings, ensuring you are job-ready. Whether you are a student or a working professional, this program provides the ultimate blend of theoretical mastery and 
            practical experience for a successful career 
          </p>
        </div>

        <div className="dm-change-images">
          <img src={one} className="dm-img dm-img-one" alt="" />
          <img src={two} className="dm-img dm-img-two" alt="" />
        </div>
      </div>

      {/* ==============================
          COURSE HIGHLIGHTS
      =============================== */}
      <div className="dm-highlight-wrapper">
        <div className="dm-highlight-left">
          <div className="dm-highlight-circle">
            <h2>06 Months Course</h2>
          </div>

          <h2 className="dm-text-digital">Data</h2>

          <img src={three} className="dm-highlight-main-img" alt="" />

          <h2 className="dm-text-marketer">Analyst</h2>
        </div>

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
              <img src={fourthImg} />
              <p>Website with your name valid for one year</p>
            </div>

            <div className="dm-highlight-card">
              <img src={fifth} />
              <p>Case Study Based Assessments</p>
            </div>

            <div className="dm-highlight-card">
              <img src={sixth} />
              <p>5 Exclusive Job Interviews</p>
            </div>

            <div className="dm-highlight-card">
              <img src={seventh} />
              <p>Module Level Certification</p>
            </div>

            <div className="dm-highlight-card">
              <img src={eighth} />
              <p>Assistance in Google & Meta Certification</p>
            </div>

            {/* <div className="dm-highlight-card">
              <img src={nineth} />
              <p>23 Advanced Tools</p>
            </div> */}
          </div>
        </div>
      </div>

      {/* ==============================
          CURRICULUM
      =============================== */}
    <div className="curr">
  <div className="curriculum">
    <h2>What Our Innovative Curriculum Covers?</h2>
    <h3>What You Learn is What You Get!</h3>
  </div>

  <div className="curriculum-boxes">

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Foundations of Data Science</h2>
      <p>
        Learn how to create a professional data science resume and portfolio that
        highlights your projects and skills. Understand the importance of building
        a strong online presence to attract job opportunities in the data science field.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Introduction to Data Science</h2>
      <p>
        Get an overview of data science fundamentals, including data collection,
        analysis and visualization. Learn how to develop models and insights that
        drive smarter, data-driven decisions.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Website Overview</h2>
      <p>
        Understand the key elements of data analysis, from data cleaning to modeling.
        Learn how data quality and insights impact business decisions and outcomes.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Search Marketing</h2>
      <p>
        Discover the role of data in driving business insights. Learn strategies to
        collect, analyze, and visualize data to uncover patterns and improve decision-making.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Data Exploration</h2>
      <p>
        Master exploring and analyzing datasets to uncover valuable insights. Learn
        how to examine datasets, identify key features, and prepare data for modeling.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Data Cleaning</h2>
      <p>
        Learn the importance of optimizing datasets through cleaning, preprocessing,
        and feature engineering. Improve the accuracy and efficiency of your data models.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Data Integration</h2>
      <p>
        Explore how external datasets enrich your analysis. Learn strategies to improve
        quality, reliability, and insights of your data models.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Social Insights</h2>
      <p>
        Analyze social data from platforms like Twitter, Facebook, and Instagram. Learn
        to extract insights, track trends, and make data-driven decisions for impact.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Data Engineering</h2>
      <p>
        Learn how to optimize data pipelines, manage data flow, and ensure efficient
        storage and processing for analytics-driven applications.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Local Data Analysis</h2>
      <p>
        Explore tools and techniques for analyzing localized datasets. Learn methods
        to extract area-specific insights for targeted strategies.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Data Pipeline Planning</h2>
      <p>
        Learn how to design robust data pipelines. Understand planning, building,
        and executing efficient data flow architectures.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>LinkedIn Ads and Optimization</h2>
      <p>
        Learn to target professionals using LinkedIn Ads for better lead generation.
        Optimize ad performance and ROI through data insights.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Twitter and Quora Marketing</h2>
      <p>
        Learn to leverage Twitter and Quora data to understand audience engagement.
        Build strategies for traffic, insights, and influence.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Data Campaigns</h2>
      <p>
        Learn to create, manage, and optimize predictive models. Understand
        feature selection, model training, and performance evaluation.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Alternative Data Analysis</h2>
      <p>
        Explore alternative & third-party datasets. Learn integration techniques
        to uncover unique insights and improve decision-making.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Data Tracking and Analysis</h2>
      <p>
        Learn to track dataset behavior using analytics tools. Manage data pipelines
        and implement accurate tracking for better insights.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Data Science: An Introduction</h2>
      <p>
        Understand the fundamentals of data science, including workflows,
        segmentation, and data-driven strategies for businesses.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Data Automation</h2>
      <p>
        Learn to automate data collection, cleaning, and transformation workflows.
        Improve efficiency using modern automation tools.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Data Strategy and Analysis</h2>
      <p>
        Learn how to create effective data strategies and analyze project outcomes.
        Assess key metrics and optimize your insights-driven approaches.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Messaging Data Analysis</h2>
      <p>
        Analyze messaging data (WhatsApp, chatbots, SMS) to extract trends,
        understand user behavior, and automate intelligent responses.
      </p>
    </div>

    <div className="div1">
      <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
      <h2>Data Science Portfolio Creation</h2>
      <p>
        Learn to build an impressive portfolio showcasing your projects,
        data visualizations, and real-world problem-solving skills.
      </p>
    </div>

  </div>
    {/* ==============================
          PLACEMENT SUPPORT
      =============================== */}
      <div className="placement-wrapper">
        <div className="placement-left">
          <h2 className="placement-title">Placement Support</h2>
          <p className="placement-subtitle">
            Get assured job opportunities from top companies with our pre-placement training.
          </p>

          <div className="placement-grid">
            <div className="placement-card"><img src={placementone} /><p>Career Guidance</p></div>
            <div className="placement-card"><img src={placementtwo} /><p>Guest Lectures</p></div>
            <div className="placement-card"><img src={placementthree} /><p>Resume Building</p></div>
            <div className="placement-card"><img src={placementfour} /><p>Mock Interviews</p></div>
            <div className="placement-card"><img src={placementfive} /><p>Job Ready Skill Training</p></div>
            <div className="placement-card"><img src={placementsix} /><p>Trained by a Data Agency</p></div>
          </div>
        </div>

        <div className="placement-right">
          <img src={four} className="placement-image" />
        </div>
      </div>

      {/* ==============================
          GET STARTED + FORM
      =============================== */}
      <div className="get-started-wrapper">
        <div className="get-started-left">
          <h2 className="gs-title">Get Started</h2>

          <div className="gs-description">
           <p>Ready to elevate your DataScience skills? Get in touch with us today! Fill out them form to access our detailed course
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
            Take the first step towards your DataScience journey now! join thousands of students and successful working professionals 
            who have transformed their careers with our best DataScience Program in Hyderabad. With live projects, case studies blended
            learning program , expert guidance, and flexible learning schedules we ensure you stay ahead in the fast-evolving world of DataScience.

          </p>
            </div>
          </div>
        </div>

        {/* Form */}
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

      {/* ==============================
          FOOTER
      =============================== */}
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
  );
}
