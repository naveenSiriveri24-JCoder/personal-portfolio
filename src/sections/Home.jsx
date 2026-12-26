import React from 'react'
import "../styles/Home.css"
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
          <button>Hire Me</button>
          <button>Contact Me</button>
        </div>

      </div>
      <div className='photo-section'>
        <img src="photo.png" alt="" />
      </div>
    </section>
    </>
    
  )
}

export default Home