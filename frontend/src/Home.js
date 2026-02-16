import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./Home.css";
import bgVideo from "./assets/food-bg.mp4";
import video2 from "./assets/video2.mp4";
import video3 from "./assets/video3.mp4";
import video4 from "./assets/video4.mp4";


import {
  FaHandHoldingHeart,
  FaUsers,
  FaAward,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaTwitter
} from "react-icons/fa";

function Home() {

  useEffect(() => {
    const counters = document.querySelectorAll(".counter");

    counters.forEach(counter => {
      const updateCounter = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;
        const increment = target / 100;

        if (count < target) {
          counter.innerText = Math.ceil(count + increment);
          setTimeout(updateCounter, 20);
        } else {
          counter.innerText = target + "+";
        }
      };
      updateCounter();
    });
  }, []);

  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <section className="hero">
        <video autoPlay loop muted playsInline className="hero-video">
          <source src={bgVideo} type="video/mp4" />
        </video>

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <h1>Reduce Food Waste. Feed Lives.</h1>
          <h3><u>From excess to impact.</u></h3>
          <p>
            Join us in connecting surplus food with those in need. Together,
            we can create a world where no plate goes to waste and every meal makes a difference.
          </p>
        </div>
      </section>

      {/* QUOTES SECTION */}
      <section className="quotes-section">
        <h2>Together, We Can End Hunger</h2>

        <div className="quotes-container">

          <div className="quote-card">
            <video autoPlay loop muted playsInline className="quote-video">
              <source src={video2} type="video/mp4" />
            </video>
            <div className="quote-overlay">
              <p>“Hunger is not a problem. It is an obscenity.”</p>
              <span>— Anne Frank</span>
            </div>
          </div>

          <div className="quote-card">
            <video autoPlay loop muted playsInline className="quote-video">
              <source src={video3} type="video/mp4" />
            </video>
            <div className="quote-overlay">
              <p>“There is enough food in the world for everyone.”</p>
              <span>— Josette Sheeran</span>
            </div>
          </div>

          <div className="quote-card">
            <video autoPlay loop muted playsInline className="quote-video">
              <source src={video4} type="video/mp4" />
            </video>
            <div className="quote-overlay">
              <p>“Ending hunger is a choice we can make.”</p>
              <span>— Nelson Mandela</span>
            </div>
          </div>

        </div>
      </section>

      {/* IMPACT SECTION */}
      <section className="impact">
        <h2>Our Impact</h2>

        <div className="impact-stats">

          <div className="impact-card">
            <FaHandHoldingHeart className="impact-icon" />
            <h3 className="counter" data-target="500">0</h3>
            <h4> Successful Donations</h4>

          </div>

          <div className="impact-card">
            <FaUsers className="impact-icon" />
            <h3 className="counter" data-target="1000">0</h3>
            <h4>Lives Impacted</h4>
          </div>

          <div className="impact-card">
            <FaAward className="impact-icon" />
            <h3 className="counter" data-target="5">0</h3>
            <h4>Years of Excellence</h4>
          </div>

        </div>
      </section>
    <footer className="footer">
      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-section">
          <h3>Food Connect</h3>
          <p className="footer-tagline">
            Reducing Food Waste, Feeding Lives
          </p>
          <p>
            Food Connect connects resturents, event organizers, and food donors with NGOs and people in need to reduce food waste and fight hunger.
          </p>
        </div>

        {/* About Section */}
        <div className="footer-section">
          <h4>About</h4>
          <p>
           Food Connect simplifies surplus food donation and distribution.It ensures food reaches the right people quickly, safely, and efficiently-reducing waste and feeding communities.
          </p>
        </div>

        {/* Contact Section */}
        <div className="footer-section">
          <h4>Contact</h4>
          <p><FaEnvelope /> support@foodconnect.com</p>
         <p><FaPhoneAlt /> +91 8897416158</p>
          <div className="social-icons">
          <FaFacebookF />
          <FaInstagram />
          <FaTwitter />
        </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <p>Donate Food</p>
          <p>Request Food</p>
      
        </div>

      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} Food Connect | Reduce Hunger Together ❤️
      </div>
    </footer>
    </>
  );
}

export default Home;
