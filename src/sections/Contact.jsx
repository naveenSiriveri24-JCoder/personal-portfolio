
import "../styles/Contact.css";

import { useState } from "react";
import emailjs from "@emailjs/browser";

import {
  FaEnvelope,
  FaLocationDot,
  FaGithub,
  FaLinkedinIn,
  FaArrowUpRightFromSquare,
  FaPaperPlane,
  FaCircleCheck,
  FaCircleExclamation
} from "react-icons/fa6";

function Contact() {

  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: ""
  });

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const templateParams = {
      from_name: formData.get("name"),
      from_email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message")
    };

    setIsSending(true);

    setStatus({
      type: "loading",
      message: "Sending your message..."
    });

    try {

      await emailjs.send(
        "service_9scw2yq",
        "template_youc41c",
        templateParams,
        {
          publicKey: "6RD4kjlVnl5tXLJwd"
        }
      );

      setStatus({
        type: "success",
        message: "Your message has been sent successfully! I'll get back to you soon."
      });

      form.reset();

    } catch (error) {

      console.error("Email sending failed:", error);

      setStatus({
        type: "error",
        message: "Something went wrong. Please try again later."
      });

    } finally {

      setIsSending(false);

    }
  };

  return (
    <section id="contact" className="contact-section">

      <div className="contact-heading">
        <h2>
          Get In <span>Touch</span>
        </h2>

        <p>
          Have a question, an opportunity or a project in mind?
          Feel free to reach out.
        </p>
      </div>

      <div className="contact-container">

        {/* LEFT SIDE - CONTACT INFORMATION */}

        <div className="contact-info">

          <span className="contact-tag">
            LET'S CONNECT
          </span>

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

              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=naveensiriveri.24@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Send Email"
                className="contact-detail"
              >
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
                href="https://www.linkedin.com/in/naveen-siriveri-457a8631b"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=naveensiriveri.24@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Send Email"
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

            <p>
              I'll get back to you as soon as possible.
            </p>

          </div>

          <form onSubmit={handleSubmit}>

            <div className="form-row">

              <div className="form-group">

                <label htmlFor="contact-name">
                  Your Name
                </label>

                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Enter your name"
                  minLength="2"
                  maxLength="100"
                  autoComplete="name"
                  required
                />

              </div>

              <div className="form-group">

                <label htmlFor="contact-email">
                  Your Email
                </label>

                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="Enter your email"
                  maxLength="254"
                  autoComplete="email"
                  required
                />

              </div>

            </div>


            <div className="form-group">

              <label htmlFor="contact-subject">
                Subject
              </label>

              <input
                type="text"
                id="contact-subject"
                name="subject"
                placeholder="What is this about?"
                minLength="3"
                maxLength="150"
                required
              />

            </div>


            <div className="form-group">

              <label htmlFor="contact-message">
                Your Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Write your message here..."
                minLength="10"
                maxLength="3000"
                required
              />

            </div>


            {/* STATUS MESSAGE */}

            {status.message && (

              <div
                className={`form-status ${status.type}`}
                role="status"
                aria-live="polite"
              >

                {status.type === "success" && <FaCircleCheck />}

                {status.type === "error" && <FaCircleExclamation />}

                {status.message}

              </div>

            )}


            {/* SEND BUTTON */}

            <button
              type="submit"
              className="send-message-btn"
              disabled={isSending}
            >

              {isSending ? "Sending..." : "Send Message"}

              <FaPaperPlane />

            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;
