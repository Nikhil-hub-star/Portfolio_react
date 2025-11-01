import React from 'react'
import profilePic from "../assets/profile.jpg";
import './global.css'

const Home = () => {

  return (
    <>
      <section id="home" class="home">
         <div class="home-content">
             <img src={profilePic} alt="Profile" className="profile-pic" />
            <h1>Hi, I'm <span>Nikhil Sharma</span></h1>
            <h3>Python & Web Developer</h3>
            <p>I create efficient,user-friendly web application with HTML,CSS,JavaScript, and python.</p>
             <div className="btn-box">
          <a href="/resume.pdf" download className="btn">📄 Download Resume</a>
          
            <a href="#contact" class="btn">Contact Me</a>
         </div>
         </div>
       </section> 
    </>
  )
}

export default Home