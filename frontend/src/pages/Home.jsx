import './Home.css'

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Expert Car Repair Services</h1>
          <p className="hero-subtitle">Quality automotive care you can trust</p>
          <p className="hero-description">
            At AutoCare, we provide professional car mechanic services with years of experience. 
            From routine maintenance to complex repairs, we've got your vehicle covered.
          </p>
          <div className="hero-buttons">
            <a href="#services" className="btn btn-primary">Our Services</a>
            <a href="/admin" className="btn btn-secondary">Admin Portal</a>
          </div>
        </div>
      </section>

      <section id="services" className="services">
        <div className="container">
          <h2>Our Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🔧</div>
              <h3>Engine Repair</h3>
              <p>Comprehensive engine diagnostics and repair services to keep your car running smoothly.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🛞</div>
              <h3>Tire Services</h3>
              <p>Tire rotation, alignment, balancing, and replacement for optimal vehicle performance.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🔋</div>
              <h3>Battery Service</h3>
              <p>Battery testing, replacement, and charging system diagnostics.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🛠️</div>
              <h3>Brake Service</h3>
              <p>Complete brake inspection, repair, and replacement services for your safety.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">⚙️</div>
              <h3>Transmission</h3>
              <p>Transmission fluid changes, repairs, and complete transmission service.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🚗</div>
              <h3>Oil Change</h3>
              <p>Quick and professional oil changes to keep your engine protected.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="why-choose-us">
        <div className="container">
          <h2>Why Choose AutoCare?</h2>
          <div className="features">
            <div className="feature">
              <h3>✓ Experienced Technicians</h3>
              <p>Our certified mechanics have years of experience with all makes and models.</p>
            </div>
            <div className="feature">
              <h3>✓ Quality Parts</h3>
              <p>We use only high-quality, reliable parts from trusted suppliers.</p>
            </div>
            <div className="feature">
              <h3>✓ Affordable Pricing</h3>
              <p>Competitive rates with transparent pricing - no hidden fees.</p>
            </div>
            <div className="feature">
              <h3>✓ Quick Service</h3>
              <p>Efficient service to get you back on the road as soon as possible.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="contact">
        <div className="container">
          <h2>Get In Touch</h2>
          <p>Ready to schedule a service? Contact us today!</p>
          <div className="contact-info">
            <div className="contact-item">
              <strong>Phone:</strong> (555) 123-4567
            </div>
            <div className="contact-item">
              <strong>Email:</strong> info@autocare.com
            </div>
            <div className="contact-item">
              <strong>Hours:</strong> Mon-Fri 8AM-6PM, Sat 9AM-4PM
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 AutoCare. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default Home
