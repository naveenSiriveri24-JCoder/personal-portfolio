import React from 'react'
import "../styles/Home.css"
import {
  FaBriefcase,
  FaEnvelope,
} from "react-icons/fa6";
const handlebtns = () => {
                document.getElementById("contact")?.scrollIntoView({
                  behavior: "smooth"
                });
              }

const Home = () => {
  return (
    <>
    <section id="home" className="home-section">

      <div className="home-content">

        <h3>Hello, I'm</h3>

        <h1>Naveen Siriveri</h1>

        <h2  className="typing-text">Java Full Stack Developer</h2>

        <p>
          I build modern web applications
          using Java, Spring Boot and React.
        </p>
        <div className='contact-btn'>
          <button onClick={handlebtns}>
            Hire Me
             <FaBriefcase />
          </button>
          <button onClick={handlebtns}>
                Contact Me
                <FaEnvelope />
          </button>
        </div>

      </div>
      <div className='photo-section'>
        <img src="giff.gif" alt="" />
      </div>
    </section>
    </>
    
  )
}

export default Home