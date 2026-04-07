import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plane, Train, Bus, MapPin, Search, User, Compass } from 'lucide-react';

export default function Home() {
  return (
    <div className="home-wrapper">
      {/* 🎥 Hero Section */}
      <section className="hero-section flex-center text-center">
        <div className="hero-bg bg-gradient-hover hover-active">
          {/* Mock video background via CSS motion gradients */}
        </div>
        <div className="hero-content container animate-fade-in relative container-content">
          <h1 className="hero-title">
            <span className="text-gradient">All-in-One</span> Travel Solution
          </h1>
          <p className="hero-description text-muted">
            Seamlessly plan, book, and track your journeys with the futuristic travel experience of Algo Nijas. Trains, Flights, and Buses—all in one place.
          </p>
          <div className="hero-actions mt-4">
            <Link to="/book" className="btn-primary btn-pulse">
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* 🎴 Service Showcase Section */}
      <section className="services-section section-padding container">
        <h2 className="section-title text-center mb-5">Our Services</h2>
        <div className="services-grid">
          
          <Link to="/book/train" className="service-card glass-panel flex-center flex-col text-center">
            <div className="icon-wrapper train-icon mb-3">
              <Train size={48} />
            </div>
            <h3>Train Booking</h3>
            <p className="text-muted text-sm">Experience cinematic railways and fast bookings for your next adventure.</p>
          </Link>

          <Link to="/book/flight" className="service-card glass-panel flex-center flex-col text-center" style={{ transform: 'translateY(-20px)' }}>
            <div className="icon-wrapper flight-icon mb-3">
              <Plane size={48} />
            </div>
            <h3>Flight Services</h3>
            <p className="text-muted text-sm">Premium aviation booking with a sky-high user experience and best prices.</p>
          </Link>

          <Link to="/book/bus" className="service-card glass-panel flex-center flex-col text-center">
            <div className="icon-wrapper bus-icon mb-3">
              <Bus size={48} />
            </div>
            <h3>Bus Travel</h3>
            <p className="text-muted text-sm">City-to-city comfort with verified routes and real-time highway insights.</p>
          </Link>
          
        </div>
      </section>

      {/* 🔍 PNR Search Highlight Section */}
      <section className="pnr-highlight-section section-padding">
        <div className="container flex-between wrap-mobile align-center gap-4">
          <div className="pnr-text flex-1">
            <h2 className="section-title">Instant <span className="text-gradient">PNR Search</span></h2>
            <p className="text-muted mb-4">Check your travel status in seconds with our lightning-fast PNR detection system equipped with smart algorithms.</p>
            <div className="input-group glass-panel flex mb-2 form-inline p-2">
              <input type="text" placeholder="Enter PNR Number..." className="input-field no-border flex-1" />
              <Link to="/pnr" className="btn-primary">
                <Search size={18} /> Search
              </Link>
            </div>
          </div>
          <div className="pnr-visual flex-1 flex-center">
            <div className="glowing-orb"></div>
          </div>
        </div>
      </section>

      {/* 📍 Live Tracking Preview */}
      <section className="tracking-section section-padding container text-center">
        <h2 className="section-title mb-4">Live Tracking Dashboard</h2>
        <p className="text-muted mb-4 max-w-2xl mx-auto">Track your Bus, Train, or Flight in real-time on our interactive animated map interface.</p>
        <div className="tracking-mockup glass-panel p-4">
           {/* Mockup Map UI */}
           <div className="map-ui relative">
             <div className="route-line"></div>
             <div className="marker marker-start flex-center"><MapPin size={20} /></div>
             <div className="marker marker-moving flex-center pulse-marker"><Plane size={16} /></div>
             <div className="marker marker-end flex-center"><MapPin size={20} /></div>
           </div>
           <div className="mt-4">
             <Link to="/track" className="btn-secondary">Open Live Track</Link>
           </div>
        </div>
      </section>

      {/* 👤 User & Connect Sections */}
      <section className="footer-links-section section-padding bg-gradient-hover text-center">
        <div className="container relative z-10">
          <h2 className="section-title mb-4">Join Algo Nijas</h2>
          <div className="flex-center gap-4 wrap-mobile">
            <Link to="/user" className="btn-primary"><User size={18}/> User Dashboard</Link>
            <Link to="/connect" className="btn-secondary"><Compass size={18}/> Connect With Us</Link>
          </div>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        /* Scoped CSS for Home */
        .home-wrapper {
          overflow-x: hidden;
        }

        .hero-section {
          min-height: 90vh;
          position: relative;
          padding: 2rem;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, rgba(7,9,15,0.3) 0%, rgba(7,9,15,1) 100%),
                      url('https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&q=80') center/cover no-repeat;
          z-index: 0;
          animation: backgroundZoom 20s infinite alternate linear;
        }
        
        .hero-bg::after {
            content: '';
            position: absolute;
            inset: 0;
            background: radial-gradient(circle at center, transparent 0%, var(--bg-dark) 100%);
        }

        @keyframes backgroundZoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }

        .container-content {
          position: relative;
          z-index: 2;
        }

        .hero-title {
          font-size: clamp(3rem, 6vw, 5rem);
          line-height: 1.1;
          margin-bottom: 1rem;
        }

        .hero-description {
          font-size: clamp(1rem, 2vw, 1.25rem);
          max-width: 600px;
          margin: 0 auto 2rem;
        }

        .mt-4 { margin-top: 2rem; }
        .mb-2 { margin-bottom: 0.5rem; }
        .mb-3 { margin-bottom: 1rem; }
        .mb-4 { margin-bottom: 2rem; }
        .mb-5 { margin-bottom: 4rem; }
        .p-2 { padding: 0.5rem; }
        .p-4 { padding: 2rem; }
        .gap-4 { gap: 2rem; }
        .flex { display: flex; }
        .flex-col { flex-direction: column; }
        .flex-1 { flex: 1; }
        .align-center { align-items: center; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .max-w-2xl { max-width: 48rem; }
        .text-center { text-align: center; }
        .text-sm { font-size: 0.875rem; }
        .relative { position: relative; }
        .z-10 { z-index: 10; }

        @media (max-width: 768px) {
          .wrap-mobile { flex-direction: column; text-align: center; }
          .services-grid { grid-template-columns: 1fr !important; }
          .service-card { transform: none !important; }
        }

        .section-title {
          font-size: 2.5rem;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-top: 2rem;
        }

        .service-card {
          padding: 3rem 2rem;
          text-decoration: none;
          color: white;
          position: relative;
          overflow: hidden;
        }

        .icon-wrapper {
          color: white;
          padding: 1.5rem;
          border-radius: 50%;
          transition: var(--transition-normal);
        }
        .train-icon { background: linear-gradient(135deg, #1f2937, #4b5563); }
        .flight-icon { background: linear-gradient(135deg, var(--neon-blue), #0ea5e9); box-shadow: 0 0 20px rgba(0,240,255,0.3); }
        .bus-icon { background: linear-gradient(135deg, var(--neon-orange), #f59e0b); }

        .service-card:hover .icon-wrapper {
          transform: scale(1.1) rotate(5deg);
        }
        
        .pnr-highlight-section {
          background: rgba(255, 255, 255, 0.02);
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .form-inline {
          border-radius: 40px;
          overflow: hidden;
        }
        .no-border {
          border: none;
          background: transparent;
        }
        .no-border:focus {
          box-shadow: none;
          background: transparent;
        }

        .glowing-orb {
          width: 250px;
          height: 250px;
          border-radius: 50%;
          background: radial-gradient(circle, var(--neon-blue) 0%, transparent 60%);
          animation: pulse 4s infinite, float 6s infinite ease-in-out;
          opacity: 0.5;
        }

        .map-ui {
          height: 200px;
          border-radius: 12px;
          background: rgba(0,0,0,0.5);
          border: 1px solid rgba(255,255,255,0.1);
          overflow: hidden;
        }
        .route-line {
          position: absolute;
          top: 50%; left: 10%; right: 10%;
          height: 2px;
          background: rgba(255,255,255,0.2);
          background-image: linear-gradient(90deg, var(--neon-blue) 50%, transparent 50%);
          background-size: 20px 100%;
          animation: moveLine 1s linear infinite;
        }
        @keyframes moveLine {
          from { background-position: 0 0; }
          to { background-position: 40px 0; }
        }
        .marker {
          position: absolute;
          width: 32px; height: 32px;
          border-radius: 50%;
          background: var(--bg-panel);
          border: var(--glass-border);
          top: calc(50% - 16px);
          color: white;
        }
        .marker-start { left: 10%; transform: translateX(-50%); }
        .marker-end { right: 10%; transform: translateX(50%); }
        .marker-moving { 
          left: 50%; 
          color: var(--neon-blue);
          border-color: var(--neon-blue);
          animation: pulse 2s infinite, float 3s infinite;
        }
      ` }} />
    </div>
  );
}
