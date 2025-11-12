import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import "./Footer.css";
import Logo from '../../assets/Logo.svg'
const Footer = () => {
  const sections = [
    {
      title: "Menu",
      items: ["Home", "Explore", "Travel", "Blog", "Pricing"],
    },
    {
      title: "Information",
      items: ["Destinations", "Terms & Conditions", "Privacy", "Support"],
    },
    {
      title: "Contact",
      items: ["+123 456 789","info@travellian.com", "1245, New York, USA"],
    },
  ];

  const socialIcons = [<FaFacebookF />, <FaTwitter />, <FaInstagram />, <FaLinkedinIn />];

  return (
    <>
    <section>
      <div className="container">
        <div className="news-letter-container">
          <h2 className=" heading h2-gray news-letter-h2">  Our Newsletter   </h2>
          <form className="news-letter-form">
            <div className="input-box">
              <label htmlFor="" className="news-label">Email</label>
              <input type="text" placeholder="Enter your email" />
            </div>
                <button className="btn">Subscribe</button>
          </form>
        </div>
      </div>
      </section>
    <footer className="footer">
      <div className="container">
        <div className="footer-container">
          <div className="footer-section">
            <img src={Logo} alt="" className="footer-logo" />
            <p className="footer-small">Copyright © Travellian 2020 All rights reserved</p>
          </div>
          {
            sections.map((section,i)=>(
          <div className="footer-section" key={i}>
            <p className="footer-p">{section.title}</p>
            <ul>
              {section.items.map((item,i)=>(
                <li key={i} className="para-small footer-list">{item}</li>
              ))}
            </ul>
          </div>
            ))}
          <div className="footer-section">
            <p className="footer-p">Follow Us</p>
            <div className="social-icons">
              {socialIcons.map((icon, i) => (
                <span key={i}>{icon}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
    </>

  );
};

export default Footer;

