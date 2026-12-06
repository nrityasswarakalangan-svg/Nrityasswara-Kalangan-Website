import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app">
      {/* Header / Nav */}
      <header className="header">
        <div className="header-inner container">
          <div className="logo">NrityaSwara Kalaangan</div>
          <nav className="nav">
            <ul className="nav-list">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#classes">Classes</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#teachers">Teachers</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-overlay" />
        <div className="hero-content container">
          <h1 className="hero-title">Dance with Grace & Tradition</h1>
          <p className="hero-subtitle">
            Classical Bharatanatyam — The rhythmic poetry in motion.
          </p>
          <a href="#classes" className="btn-primary">Explore Classes</a>
        </div>
      </section>

      {/* About Section */}
      <section className="about container" id="about">
        <h2 className="section-title">About Us</h2>
        <p className="section-text">
          At NrityaSwara Kalaangan, we embrace the timeless beauty of Bharatanatyam.
          Our school is built on tradition, precision, and expressive storytelling.
        </p>
      </section>

      {/* Classes / Pricing Section */}
      <section className="classes container" id="classes">
        <h2 className="section-title">Our Programs</h2>
        <div className="class-cards">
          <div className="card">
            <h3>Beginner</h3>
            <p>Basics + Adavus + Rhythm</p>
            <span className="price">₹ X,XXX / month</span>
            <a className="btn-secondary" href="#contact">Join Now</a>
          </div>
          <div className="card">
            <h3>Intermediate</h3>
            <p>Jatis + Abhinaya</p>
            <span className="price">₹ X,XXX / month</span>
            <a className="btn-secondary" href="#contact">Join Now</a>
          </div>
          <div className="card">
            <h3>Advanced</h3>
            <p>Margam + Performance</p>
            <span className="price">₹ X,XXX / month</span>
            <a className="btn-secondary" href="#contact">Join Now</a>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery container" id="gallery">
        <h2 className="section-title">Gallery</h2>
        <div className="gallery-grid">
          <img src="./src/images/1.jpg" alt="Dance 1" />
          <img src="./src/images/2.jpg" alt="Dance 2" />
          <img src="./src/images/3.jpg" alt="Dance 3" />
          <img src="./src/images/4.jpg" alt="Dance 4" />
        </div>
      </section>

      {/* Teachers / Team Section */}
      <section className="teachers container" id="teachers">
        <h2 className="section-title">Our Gurus</h2>
        <div className="teacher-cards">
          <div className="teacher-card">
            <img src="/src/images/5.jpg" alt="Guru 1" />
            <h3>Guru Name 1</h3>
            <p>Senior Bharatanatyam Teacher</p>
          </div>
          <div className="teacher-card">
            <img src="/src/images/6.jpg" alt="Guru 2" />
            <h3>Guru Name 2</h3>
            <p>Expression Specialist</p>
          </div>
          <div className="teacher-card">
            <img src="/src/images/7.jpg" alt="Guru 3" />
            <h3>Guru Name 3</h3>
            <p>Rhythm & Margam Guru</p>
          </div>
        </div>
      </section>

      {/* Pricing / Packages */}
      <section className="pricing container" id="pricing">
        <h2 className="section-title">Pricing Plans</h2>
        <div className="pricing-cards">
          <div className="pricing-card">
            <h3>Ballet / Dance Monthly</h3>
            <span className="price">₹ 2,000 / month</span>
            <ul>
              <li>One class per week</li>
              <li>Group performance opportunity</li>
              <li>Costume guidance</li>
            </ul>
            <button className="btn-secondary">Enroll Now</button>
          </div>
          <div className="pricing-card">
            <h3>Performance Package</h3>
            <span className="price">₹ 5,000 / term</span>
            <ul>
              <li>Rehearsals</li>
              <li>Stage Makeup</li>
              <li>Solo / Group Dance</li>
            </ul>
            <button className="btn-secondary">Enroll Now</button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact container" id="contact">
        <h2 className="section-title">Contact Us</h2>
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="4" />
          <button className="btn-primary">Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <p>© 2025 NrityaSwara Kalaangan</p>
          <p>Follow us on social media</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
