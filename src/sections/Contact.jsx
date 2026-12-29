
import "../styles/Contact.css";

import {
  FaEnvelope,
  FaLocationDot,
  FaGithub,
  FaLinkedinIn,
  FaArrowUpRightFromSquare,
  FaPaperPlane
} from "react-icons/fa6";

function Contact() {

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const mailSubject = encodeURIComponent(subject);
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:your-email@gmail.com?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section id="contact" className="contact-section">

      <div className="contact-heading">
        <h2>Get In <span>Touch</span></h2>
        <p>
          Have a question, an opportunity or a project in mind?
          Feel free to reach out.
        </p>
      </div>

      <div className="contact-container">

        {/* LEFT SIDE - CONTACT INFORMATION */}

        <div className="contact-info">

          <span className="contact-tag">LET'S CONNECT</span>

          <h3>
            Let's work
            <span> together.</span>
          </h3>

          <p className="contact-description">
            I'm always open to discussing new opportunities,
            interesting projects and ideas. Let's connect and
            create something meaningful together.
          </p>

          <div className="contact-details">

            <a href="mailto:your-email@gmail.com" className="contact-detail">
              <div className="contact-icon">
                <FaEnvelope />
              </div>

              <div>
                <span>Email Me</span>
                <h4>naveensiriveri.24@gmail.com</h4>
              </div>

              <FaArrowUpRightFromSquare className="detail-arrow" />
            </a>

            <div className="contact-detail">
              <div className="contact-icon">
                <FaLocationDot />
              </div>

              <div>
                <span>Location</span>
                <h4>Hyderabad, India</h4>
              </div>
            </div>

          </div>

          <div className="contact-socials">
            <h4>Connect with me</h4>

            <div className="social-links">

              <a
                href="https://github.com/naveenSiriveri24-JCoder"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/your-username"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="mailto:your-email@gmail.com"
                aria-label="Email"
              >
                <FaEnvelope />
              </a>

            </div>
          </div>

        </div>


        {/* RIGHT SIDE - CONTACT FORM */}

        <div className="contact-form-card">

          <div className="form-heading">
            <h3>Send me a message</h3>
            <p>I'll get back to you as soon as possible.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="form-row">

              <div className="form-group">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="Enter your email"
                  required
                />
              </div>

            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">Subject</label>
              <input
                type="text"
                id="contact-subject"
                name="subject"
                placeholder="What is this about?"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Write your message here..."
                required
              />
            </div>

            <button type="submit" className="send-message-btn">
              Send Message
              <FaPaperPlane />
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;
