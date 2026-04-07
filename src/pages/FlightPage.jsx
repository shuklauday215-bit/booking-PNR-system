import { useState } from 'react';
import { Plane } from 'lucide-react';

export default function FlightPage() {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="page-wrapper flight-theme">
      <div className="bg-video">
        <video autoPlay loop muted playsInline>
           {/* Fallback to CSS animation if video not present */}
        </video>
        <div className="overlay"></div>
        <div className="clouds slide-clouds"></div>
      </div>

      <div className="content-container container">
        <h1 className="hero-text text-gradient">Elevate Your Journey</h1>
        <p className="subtitle">Premium Aviation Booking with Sky-High Comfort</p>
        
        <div className="features glass-panel flex-center gap-4">
          <div className="feature">✓ Best Prices</div>
          <div className="feature">✓ Web Check-in</div>
          <div className="feature">✓ Live Status</div>
        </div>

        <button 
          className={`book-btn ${hovered ? 'expand' : 'pulse'}`}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onClick={() => window.open("https://www.skyscanner.co.in/?locale=en-GB&gclsrc=aw.ds&&utm_source=google&utm_medium=cpc&utm_campaign=IN-Travel-Search-Brand-SkyscannerPure-Desktop&utm_term=skyscanner&associateID=SEM_FLI_19465_00000&campaign_id=21456707965&adgroupid=167310367911&keyword_id=kwd-400074527&gad_source=1&gad_campaignid=21456707965&gbraid=0AAAAAD3oWFhwhu_9N2Ljwip48j502nndm&gclid=Cj0KCQjws83OBhD4ARIsACblj18g1s8VHNXv9yfa82OzLRUhLGTVoKDgp1z84HcpJeyhMHtwTSnZ660aAsJAEALw_wcB", "_blank")}
        >
          <Plane className="btn-icon" /> Book Flight
        </button>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .flight-theme {
          position: relative;
          min-height: calc(100vh - 80px);
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
        }

        .bg-video {
          position: absolute;
          inset: 0;
          z-index: -1;
          background: url('https://images.unsplash.com/photo-1541447271487-09612b3f49f7?auto=format&fit=crop&q=80') center/cover;
          background-attachment: fixed;
        }
        .overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, rgba(0, 160, 255, 0.2), var(--bg-dark));
        }

        /* Mock clouds */
        .clouds {
          position: absolute;
          inset: 0;
          background: transparent url('https://www.transparenttextures.com/patterns/stardust.png') repeat top center;
          opacity: 0.3;
        }
        .slide-clouds {
          animation: slideClouds 60s linear infinite;
        }
        @keyframes slideClouds {
          0% { background-position: 0 0; }
          100% { background-position: 1000px 0; }
        }

        .hero-text {
          font-size: clamp(3rem, 8vw, 6rem);
          text-shadow: 0 4px 20px rgba(0, 240, 255, 0.3);
          margin-bottom: 1rem;
        }
        .subtitle {
          font-size: 1.5rem;
          color: #e0f2fe;
          margin-bottom: 3rem;
        }

        .features {
          padding: 1rem 3rem;
          display: inline-flex;
          border-radius: 50px;
          margin-bottom: 4rem;
        }
        .feature {
          font-weight: 500;
          color: var(--neon-blue);
        }

        .book-btn {
          font-size: 1.25rem;
          padding: 1rem 3rem;
          border-radius: 40px;
          background: linear-gradient(45deg, #0284c7, #38bdf8);
          color: white;
          font-family: var(--font-heading);
          display: flex;
          align-items: center;
          gap: 1rem;
          margin: 0 auto;
          box-shadow: 0 0 20px rgba(56, 189, 248, 0.5);
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .book-btn.expand {
          padding: 1rem 5rem;
          transform: scale(1.05);
          box-shadow: 0 0 40px rgba(56, 189, 248, 0.8);
          letter-spacing: 2px;
        }
        .book-btn.pulse {
          animation: pulse 2s infinite;
        }
        .btn-icon {
          transition: transform 0.3s;
        }
        .book-btn:hover .btn-icon {
          transform: translateX(10px) translateY(-10px) scale(1.2);
        }

        .gap-4 { gap: 2rem; }
      ` }} />
    </div>
  );
}
