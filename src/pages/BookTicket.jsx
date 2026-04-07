import { Link } from 'react-router-dom';
import { Plane, Train, Bus } from 'lucide-react';

export default function BookTicket() {
  return (
    <div className="section-padding container text-center book-ticket-wrapper">
      <h1 className="section-title mb-4 animate-fade-in text-gradient">Book Your Next Journey</h1>
      <p className="text-muted mb-5 max-w-2xl mx-auto animate-fade-in animate-delay-1">
        Choose your preferred mode of transportation and immerse yourself in our dedicated booking experiences.
      </p>

      <div className="grid-3 animate-fade-in animate-delay-2">
        <Link to="/book/flight" className="transport-card flight">
          <div className="card-bg"></div>
          <div className="card-content">
            <Plane size={64} className="icon mb-3" />
            <h2 className="mb-2">Flights</h2>
             <p className="text-sm">Soar the skies with premium aviation booking.</p>
          </div>
        </Link>
        <Link to="/book/train" className="transport-card train">
          <div className="card-bg"></div>
          <div className="card-content">
            <Train size={64} className="icon mb-3" />
            <h2 className="mb-2">Trains</h2>
            <p className="text-sm">Cinematic railways and fast tickets.</p>
          </div>
        </Link>
        <Link to="/book/bus" className="transport-card bus">
          <div className="card-bg"></div>
          <div className="card-content">
            <Bus size={64} className="icon mb-3" />
            <h2 className="mb-2">Buses</h2>
             <p className="text-sm">Highway comfort and reliable transit.</p>
          </div>
        </Link>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .mb-2 { margin-bottom: 0.5rem; }
        .mb-3 { margin-bottom: 1rem; }
        .mb-4 { margin-bottom: 2rem; }
        .mb-5 { margin-bottom: 4rem; }
        .text-sm { font-size: 0.9rem; opacity: 0.8; }
        .max-w-2xl { max-width: 48rem; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        
        .grid-3 {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }

        .transport-card {
          position: relative;
          height: 350px;
          border-radius: 20px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          color: white;
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
          transition: transform var(--transition-smooth), box-shadow var(--transition-smooth);
        }

        .transport-card:hover {
          transform: translateY(-10px) scale(1.02);
          z-index: 2;
        }

        .card-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          transition: transform 5s ease;
          filter: brightness(0.4);
        }
        .transport-card:hover .card-bg {
          transform: scale(1.1);
          filter: brightness(0.6);
        }

        .flight .card-bg { background-image: url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80'); }
        .train .card-bg { background-image: url('https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&q=80'); }
        .bus .card-bg { background-image: url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80'); }

        .card-content {
          position: relative;
          z-index: 10;
          padding: 2rem;
          transition: transform var(--transition-fast);
        }

        .transport-card:hover .card-content {
          transform: scale(1.1);
        }

        .icon {
          animation: float 4s infinite ease-in-out;
        }
        
        .flight .icon { color: var(--neon-blue); text-shadow: 0 0 15px rgba(0,240,255,0.5); }
        .train .icon { color: #a1a1aa; text-shadow: 0 0 15px rgba(255,255,255,0.2); }
        .bus .icon { color: var(--neon-orange); text-shadow: 0 0 15px rgba(255,94,0,0.5); }

      ` }} />
    </div>
  );
}
