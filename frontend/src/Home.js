import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./Home.css";

function Home() {
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>Reduce Food Waste. Feed Lives.</h1>
          <p>
            Connect food donors with NGOs to help feed those in need.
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
              <p>
                “Hunger is not a problem. It is an obscenity.”
              </p>
              <span>— Anne Frank</span>
            </div>
          </div>

          <div className="quote-card">
            <img
              src="https://images.unsplash.com/photo-1593113598332-cd288d649433"
              alt="Food Donation"
            />
            <div className="quote-overlay">
              <p>
                “There is enough food in the world for everyone.”
              </p>
              <span>— Josette Sheeran</span>
            </div>
          </div>

          <div className="quote-card">
            <img
              src="https://images.unsplash.com/photo-1581579186913-45ac3e6efe93"
              alt="Helping Children"
            />
            <div className="quote-overlay">
              <p>
                “Ending hunger is a choice we can make.”
              </p>
              <span>— Nelson Mandela</span>
            </div>
          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <h2>Platform Features</h2>
        <div className="feature-cards">
          <div className="feature-card">
            <h3>Real-Time Alerts</h3>
            <p>Instant notifications when food is donated.</p>
          </div>
          <div className="feature-card">
            <h3>Secure Authentication</h3>
            <p>Protected login for donors and NGOs.</p>
          </div>
          <div className="feature-card">
            <h3>Track Donations</h3>
            <p>Monitor donation status updates.</p>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section className="impact">
        <h2>Our Impact</h2>
        <div className="impact-stats">
          <div>
            <h3>500+</h3>
            <p>Meals Donated</p>
          </div>
          <div>
            <h3>50+</h3>
            <p>NGO Partners</p>
          </div>
          <div>
            <h3>100+</h3>
            <p>Active Donors</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Join Us in Fighting Hunger</h2>
        <button className="btn-primary">Get Started</button>
      </section>

      <Footer />
    </>
  );
}

export default Home;