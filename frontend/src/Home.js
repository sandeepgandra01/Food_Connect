import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./Home.css";
import bgVideo from "./assets/food-bg.mp4"; // import video

function Home() {
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <section className="hero">

        {/* Background Video */}
        <video autoPlay loop muted playsInline className="hero-video">
          <source src={bgVideo} type="video/mp4" />
        </video>

        {/* Dark Overlay */}
        <div className="hero-overlay"></div>

        {/* Content */}
        <div className="hero-content">
          <h1>Reduce Food Waste. Feed Lives.</h1>
          <h3> <u>From excess to impact.</u></h3>
          <p>
            Join us in connecting surplus food with those in need. Together, we can create a world where no plate goes to waste and every meal makes a difference.
          </p>
          
        </div>

      </section>

      {/* HUNGER QUOTES SECTION */}
      <section className="quotes-section">
        <h2>Together, We Can End Hunger</h2>

        <div className="quotes-container">
          <div className="quote-card">
            <img
              src="https://images.unsplash.com/photo-1606787366850-de6330128bfc"
              alt="Hungry Child"
            />
            <div className="quote-overlay">
              <p>“Hunger is not a problem. It is an obscenity.”</p>
              <span>— Anne Frank</span>
            </div>
          </div>

          <div className="quote-card">
            <img
              src="https://images.unsplash.com/photo-1593113598332-cd288d649433"
              alt="Food Donation"
            />
            <div className="quote-overlay">
              <p>“There is enough food in the world for everyone.”</p>
              <span>— Josette Sheeran</span>
            </div>
          </div>

          <div className="quote-card">
            <img
              src="https://images.unsplash.com/photo-1581579186913-45ac3e6efe93"
              alt="Helping Children"
            />
            <div className="quote-overlay">
              <p>“Ending hunger is a choice we can make.”</p>
              <span>— Nelson Mandela</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;
