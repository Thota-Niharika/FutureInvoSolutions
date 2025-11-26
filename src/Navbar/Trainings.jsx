import React,{useState} from 'react'
import "./Training.css"
import one from "./trainingImages/Training-one.png"
import two from "./trainingImages/Training-two.png"
import three from "./trainingImages/Training-three.png"
import four from "./trainingImages/Training-four.png"
import { Link } from "react-router-dom";

import head1 from "./trainingImages/head1.png"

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


import { faEnvelope, faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";

import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAnglesDown } from "@fortawesome/free-solid-svg-icons";


import placementone from "./placement-support-images/placement-one.png";
import placementtwo from "./placement-support-images/placement-two.png";
import placementthree from "./placement-support-images/placement-three.png"
import placementfour from "./placement-support-images/placement-four.png";
import placementfive from "./placement-support-images/placement-five.png";
import placementsix from "./placement-support-images/placement-six.jpg"
import bgimg from "./navbar-images/bgimg.png"

export default function Trainings() {

  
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

  {/* HERO CONTENT */}
  <section className="dm-hero-section">
    <div className="dm-hero-text">
      <h1>AI Enhanced Digital<br />Marketing Course</h1>

      <p>
        Our AI Enhanced Digital Marketing Course trains you to use advanced AI tools 
        and insights to improve your digital marketing strategies. Learn to connect 
        more personally with your audience through smarter targeting, automate tasks, 
        and analyze campaign performance with AI for real-time improvements. 
        Step into the future with AI-powered campaigns that stand out.
      </p>
    </div>

    <div className="dm-hero-image">
      <img src={head1}/>
    </div>
  </section>







 
 
</div>

  <div className="dm-change-wrapper">

  {/* LEFT TEXT SECTION */}
  <div className="dm-change-text">
    <h1>Be the Digital Change Maker @ 6 Months!</h1>

    <p>
      Ready to conquer the world of digital marketing! Our best digital marketing
      course in Hyderabad is a comprehensive journey designed to equip you with
      advanced skills that set you apart in this competitive field. Over 6 months
      of in-depth training, you will explore cutting-edge digital marketing
      techniques while gaining insights from industry leaders.
      <br /><br />
      Following this, a 3-month internship allows you to apply your learning in
      real-world settings, ensuring you are job-ready. Whether you are a student
      or a working professional, this program provides the perfect blend of
      theoretical mastery and practical experience for a successful career.
    </p>
  </div>

  {/* RIGHT IMAGES SECTION */}
  <div className="dm-change-images">
    <img src={one} className="dm-img dm-img-one" alt="Digital Marketing 1" />
    <img src={two} className="dm-img dm-img-two" alt="Digital Marketing 2" />
  </div>

</div>


<div className="dm-highlight-wrapper">

  {/* LEFT SECTION */}
  <div className="dm-highlight-left">
    <div className="dm-highlight-circle">
      <h2>06 Months Course</h2>
    </div>

    <h2 className="dm-text-digital">Digital</h2>

    <img src={three} alt="Digital Marketing" className="dm-highlight-main-img" />

    <h2 className="dm-text-marketer">Marketer</h2>
  </div>

  {/* RIGHT SECTION */}
  <div className="dm-highlight-right">

    <h2 className="dm-course-heading">Course Highlights</h2>

    <div className="dm-highlight-grid">

      <div className="dm-highlight-card">
        <img src={first} alt="IT Company" />
        <p>Learn with Best IT Company</p>
      </div>

      <div className="dm-highlight-card">
        <img src={second} alt="Internship" />
        <p>3 Months Internship Certification</p>
      </div>

      <div className="dm-highlight-card">
        <img src={third} alt="Training" />
        <p>100% Practical Oriented Training</p>
      </div>

      <div className="dm-highlight-card">
        <img src={fourth} alt="Website" />
        <p>Website with your name valid for one year</p>
      </div>

      <div className="dm-highlight-card">
        <img src={fifth} alt="Case Study" />
        <p>Case Study Based Assessments</p>
      </div>

      <div className="dm-highlight-card">
        <img src={sixth} alt="Interview" />
        <p>5 Exclusive job interview</p>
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

<div className="curr">
  
   <div className="curriculum">
            <h2>What Our Innovative Curriculum Covers?</h2>
            <h3>What You Learn is What You Get!</h3>
           </div>
        <div className="curriculum-boxes">
         <div className="div1">
          <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
           <h2>Introduction to Marketing</h2>
          <p>Explore the core principles of traditional marketing and their relevance
             in today's digital landscape. Learn how to identify target markets and create value for customers.</p>
         </div>
          <div className="div1">
            <FontAwesomeIcon icon={faVolumeHigh} id="volume" />

           <h2>Introduction to Digital Marketing</h2>
          <p>Get an overview of digital marketing fundamentals,including online platforms and channels. Learn how to develop
            strategies that drive brand visibility and engagement
          </p>
         </div>
          <div className="div1">
              <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
           <h2>Website Overview</h2>
          <p>Understand the key elements of building a website , from design to functionality. Learn how website 
            performance impacts user experience and conversions.
          </p>
         </div>
          <div className="div1">
              <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
           <h2>Search Marketing</h2>
          <p>Discover the role paid and organic search in driving traffic to websites. Learn strategies to optimize
             for serach engines and increase online visibility.
          </p>
         </div>
          <div className="div1">
              <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
           <h2>Keyword Research</h2>
          <p>Master the art of finding relevant keywords to optimize your content.
            Learn how to conduct keyword research to improve your SEO and PPC campaigns.
          </p>
         </div>
          <div className="div1">
              <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
           <h2>On Page SEO</h2>
          <p>Learn the importance of optimizing on page elements like content,headings,and meta tags. Discover best practices to improve 
            search engine rankings.
          </p>
         </div>
          <div className="div1">
              <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
           <h2>Off Page SEO</h2>
          <p>Explore how to build authority through off-page tactics like link building and social signals. Learn stratagies to improve your site's 
            reputation and search performance
          </p>
         </div>
          <div className="div1">
              <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
           <h2>Socaial Advertising</h2>
          <p>Dive into the world of paid social advertising on platforms like facebook and instagram. Learn to optimize add compaigns for maximum reach and engagement</p>
         </div>
          <div className="div1">
              <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
           <h2>Technical SEO</h2>
          <p>Understand how to optimize website architecture .speed ,and indexing for search engines .Learn how to resolve common technical SEO issues that can impact rankings

          </p>
         </div>
          <div className="div1">
              <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
           <h2>Local SEO</h2>
          <p>Learn to optimize your website for local search results to target customers nearby.
            Discover tools and techniques like Google My Business for local visibility
          </p>
         </div>
          <div className="div1">
              <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
           <h2>Social Media Planning and Implementation</h2>
          <p>Create effective social media strategies tailored to your brand's goals. Learn to plan, create, and implement social content that 
            resonates with your audience.
          </p>
         </div>
          <div className="div1">
              <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
           <h2>LinkedIn Ads and Optimization</h2>
          <p>Learn to target professionals using LinkedIn Ads to generate quality leads.
            Explore optimization techniques to increase ad performance and ROI.
          </p>
         </div>
          <div className="div1">
              <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
           <h2>Twitter and Quora Marketing</h2>
          <p>Discover how to leverage Twitter and Quora to drive traffic and enagage with audiences.Learn strategies 
            to create meaningful interactions on these platforms.
          </p>
         </div>
          <div className="div1">
              <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
           <h2>Google Ads</h2>
          <p>Master the skills to create ,manage ,and optimize Google Ads campaigns.Learn about bidding strategies ,targetting, and conversion tracking.</p>
         </div>
          <div className="div1">
              <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
           <h2>Bing Ads and Taboola Marketing</h2>
          <p>Explore Bing Ads and Tabools as alternative platforms for paid advertising.Learn to set up campaigns and drive traffic with these underused networks.</p>
         </div>
          <div className="div1">
              <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
           <h2>Google Analytics and Tag Manager</h2>
          <p>Learn to track and analyze website performance using Google Analytics.
            Discover how to use Google Tag Manager to manage tags and implement event tracking.
          </p>
         </div>
          <div className="div1">
              <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
           <h2>Email Marketing: An Introduction</h2>
          <p>Explore the basics of email marketing,from campaign setup to audience segmentation.Learn how to create emails that engage and convert leads.</p>
         </div>
          <div className="div1">
              <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
           <h2>Lead Automation</h2>
          <p>Learn to automate your lead generation and nurturing processses to save time and increase conversions. Explore tools and strategies for effective lead management</p>
         </div>
          <div className="div1">
              <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
           <h2>Marketing Strategy and Analysis</h2>
          <p>Understanding how to create a winning marketing strategy and analyze campaign results. Learn to assess key metrics and optimize your approach based on data insights.</p>
         </div>
          <div className="div1">
              <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
           <h2>WhatsApp Marketing</h2>
          <p>Discover how to use WhatsApp as a direct communication tool to engage customers. Learn techniques for personalized messaging and automated responses</p>
         </div>
          <div className="div1">
              <FontAwesomeIcon icon={faVolumeHigh} id="volume" />
           <h2>Resume Building and Portfolio Creation</h2>
          <p>Learn how to create a professional resume and portfolio that showcases your skills. Understand the importance of building a strong online presence for job opportunities</p>
         </div>
  </div> 

  
{/* PLACEMENT SUPPORT SECTION */}
<div className="placement-wrapper">

  {/* LEFT MAIN CONTAINER */}
  <div className="placement-left">

    <h2 className="placement-title">Placement Support</h2>
    <p className="placement-subtitle">
      Get assured job opportunities from top companies with our 
      pre-placement training program.
    </p>

    {/* GRID BOXES */}
    <div className="placement-grid">

      <div className="placement-card">
        <img src={placementone} alt="Career Guidance" />
        <p>Career Guidance</p>
      </div>

      <div className="placement-card">
        <img src={placementtwo} alt="Guest Lectures" />
        <p>Guest Lectures</p>
      </div>

      <div className="placement-card">
        <img src={placementthree} alt="Resume Building" />
        <p>Resume Building</p>
      </div>

      <div className="placement-card">
        <img src={placementfour} alt="Mock Interviews" />
        <p>Mock Interviews</p>
      </div>

      <div className="placement-card">
        <img src={placementfive} alt="Job Ready Skills" />
        <p>Job Ready Skill <br /> Training</p>
      </div>

      <div className="placement-card">
        <img src={placementsix} alt="Digital Marketing Agency" />
        <p>
          Trained By a Digital <br /> Marketing Agency
        </p>
      </div>

    </div>

  </div>

  {/* RIGHT IMAGE SECTION */}
  <div className="placement-right">
    <img src={four} alt="Placement Illustration" className="placement-image"/>
  </div>

</div>



<div className="get-started-wrapper">

  {/* LEFT CONTENT SECTION */}
  <div className="get-started-left">

    <h2 className="gs-title">Get Started</h2>

    <div className="gs-description">
      <p>
        Ready to elevate your digital marketing skills? Get in touch with us today!
        Fill out the form to access our detailed course package, including pricing,
        curriculum, and flexible learning options. Whether you're looking to
        kickstart your career or advance your current skill set, our expert team
        is here to guide you every step of the way.
      </p>

      <ul className="gs-list">
        <li>Flexible Learning Schedules</li>
        <li>Personalized Career Guidance</li>
        <li>Lifetime Access to Course Materials</li>
      </ul>

      <div className="gs-extra">
        <h2>Don't Miss Out</h2>
        <p>
          Take the first step towards your digital marketing journey now! Join
          thousands of students and successful working professionals who have
          transformed their careers with our best Digital Marketing Program in
          Hyderabad. With live projects, case studies, blended learning, expert
          guidance, and flexible schedules — we ensure you stay ahead in the
          evolving digital world.
        </p>
      </div>
    </div>
  </div>

  {/* RIGHT FORM SECTION */}
  <div className="get-started-form">

    <h2 className="form-title">Apply For Upcoming Batches</h2>

    <form onSubmit={handleSubmit}>

      <label>Your Name <span>*</span></label>
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
      />

      <label>Email Address <span>*</span></label>
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
      />

      <label>Mobile Number <span>*</span></label>
      <input
        type="number"
        name="mobile"
        value={formData.mobile}
        onChange={handleChange}
      />

      <label>City <span>*</span></label>
      <input
        type="text"
        name="city"
        value={formData.city}
        onChange={handleChange}
      />

      <label>Occupation <span>*</span></label>
      <input
        type="text"
        name="occupation"
        value={formData.occupation}
        onChange={handleChange}
      />

      <label>Message <span>*</span></label>
      <input
        type="text"
        id="comments-box"
        name="message"
        value={formData.message}
        onChange={handleChange}
      />

      <button className="submit-btn">Submit</button>
    </form>
  </div>
</div>







<div className="footer-training">

  <div className="footer-inner">

    {/* Logo + Description + Social */}
    <div className="footer-col footer-about">
      <img src={footericon} alt="Company Logo" />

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

<div className="last-line-training">
  <i>© 2025 Futureinvo IT Solutions</i>
  <i>Terms & Conditions</i>
  <i>Privacy Policy</i>
</div>
</div>











</>
  )
}
