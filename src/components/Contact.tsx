import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:aditisingh7411@gmail.com" data-cursor="disable">
                aditisingh7411@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+918102817906" data-cursor="disable">
                +91-8102817906
              </a>
            </p>
            <h4>Education</h4>
            <p>
              B.Tech – CSE (AI &amp; ML)
              <br />
              Rungta International Skills University, Bhilai
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            {/* TODO: Replace # with Aditi Singh's actual profile URLs */}
            <a
              href="#"
              aria-label="GitHub profile"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="#"
              aria-label="LinkedIn profile"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="#"
              aria-label="Portfolio website"
              data-cursor="disable"
              className="contact-social"
            >
              Portfolio <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Aditi Singh</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
