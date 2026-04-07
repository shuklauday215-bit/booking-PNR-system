import { useState, useEffect } from 'react';
import { Target, Search, Navigation } from 'lucide-react';

export default function LiveTrack() {
  const [trackingId, setTrackingId] = useState('');
  const [tracking, setTracking] = useState(false);
  
  const handleTrack = (e) => {
    e.preventDefault();
    if(trackingId) setTracking(true);
  };

  return (
    <div className="section-padding container text-center">
      <h1 className="section-title mb-2">Live Track Your <span className="text-gradient">Journey</span></h1>
      <p className="text-muted mb-5 max-w-2xl mx-auto">Real-time GPS tracking dashboard for precise vehicle locations.</p>

      {!tracking ? (
        <div className="glass-panel max-w-xl mx-auto p-5 animate-fade-in">
          <form className="flex-col gap-4" onSubmit={handleTrack}>
            <input 
              type="text" 
              className="input-field radar-input" 
              placeholder="Enter Vehicle/Flight/Train ID..." 
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary w-full flex-center btn-pulse">
              <Target size={20} /> Track Now
            </button>
          </form>
        </div>
      ) : (
        <div className="dashboard-grid animate-fade-in">
          {/* Main Map View */}
          <div className="map-view glass-panel">
             <div className="radar-bg"></div>
             <div className="radar-sweep"></div>
             
             {/* Mock Map Route */}
             <div className="tracking-path">
               <div className="path-line"></div>
               <div className="path-dot start"></div>
               <div className="path-dot vehicle pulse-marker">
                 <Navigation size={16} fill="var(--neon-green)" color="var(--neon-green)" />
               </div>
               <div className="path-dot end"></div>
             </div>
          </div>

          {/* Sidebar Stats */}
          <div className="stats-sidebar flex-col gap-4">
            <div className="glass-panel p-4 text-left glass-hover">
              <p className="text-muted text-sm uppercase">Current Location</p>
              <h3 className="text-neon-green">Bhopal Junction (Approaching)</h3>
            </div>
            <div className="glass-panel p-4 text-left glass-hover">
              <p className="text-muted text-sm uppercase">Next Stop</p>
              <h3>Itarsi Junction</h3>
            </div>
            <div className="glass-panel p-4 text-left glass-hover">
              <p className="text-muted text-sm uppercase">Est. Arrival Time</p>
              <h3>10:45 PM <span className="badge badge-success">On Time</span></h3>
            </div>
            
            <button onClick={() => setTracking(false)} className="btn-secondary w-full">Track Another</button>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .max-w-xl { max-width: 36rem; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .p-5 { padding: 2.5rem; }
        .p-4 { padding: 1.5rem; }
        .w-full { width: 100%; justify-content: center; }
        .mb-2 { margin-bottom: 0.5rem; }
        .mb-5 { margin-bottom: 4rem; }
        .gap-4 { display: flex; gap: 1rem; }
        .text-left { text-align: left; }
        .text-sm { font-size: 0.8rem; letter-spacing: 1px; }
        .uppercase { text-transform: uppercase; }
        .text-neon-green { color: var(--neon-green); text-shadow: 0 0 10px rgba(0,255,102,0.3); }

        .radar-input { border: 1px solid var(--neon-blue); }
        .radar-input:focus { box-shadow: 0 0 15px rgba(0, 240, 255, 0.4); }

        .dashboard-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 2rem;
          text-align: left;
        }

        @media (max-width: 900px) {
          .dashboard-grid { grid-template-columns: 1fr; }
        }

        .map-view {
          min-height: 500px;
          position: relative;
          background: #020617; /* Darker navy */
          overflow: hidden;
          border: 1px solid rgba(0, 240, 255, 0.2);
        }

        /* Radar Grid */
        .radar-bg {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(0, 240, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 240, 255, 0.1) 1px, transparent 1px);
          background-size: 40px 40px;
        }

        .radar-sweep {
          position: absolute;
          top: 50%; left: 50%;
          width: 200%; height: 200%;
          background: conic-gradient(from 0deg, transparent 70%, rgba(0, 240, 255, 0.4) 100%);
          transform-origin: 0 0;
          animation: sweep 4s linear infinite;
          border-radius: 50%;
        }

        @keyframes sweep { 100% { transform: rotate(360deg); } }

        /* Path Animation */
        .tracking-path {
          position: absolute;
          inset: 10%;
          display: flex;
          align-items: center;
        }
        .path-line {
          position: absolute;
          width: 80%; height: 2px;
          left: 10%; top: 50%;
          background: rgba(255,255,255,0.1);
        }
        .path-line::after {
          content: '';
          position: absolute; left: 0; top: 0; height: 100%;
          width: 60%;
          background: var(--neon-green);
          box-shadow: 0 0 10px var(--neon-green);
        }

        .path-dot {
          position: absolute;
          width: 16px; height: 16px;
          border-radius: 50%;
          background: #fff;
          top: calc(50% - 8px);
        }
        .start { left: 10%; background: #94a3b8; }
        .end { right: 10%; background: #ef4444; }
        
        .vehicle {
          left: 60%;
          background: transparent;
          width: 32px; height: 32px;
          top: calc(50% - 16px);
          display: flex; align-items: center; justify-content: center;
          transform: rotate(90deg); /* point forward */
        }

        .pulse-marker::before {
          content: '';
          position: absolute; inset: -10px;
          border-radius: 50%;
          border: 2px solid var(--neon-green);
          animation: pulseMarker 1.5s infinite;
        }
        @keyframes pulseMarker {
          0% { transform: scale(0.5); opacity: 1; }
          100% { transform: scale(2); opacity: 0; }
        }

        .glass-hover:hover {
          border-color: rgba(0, 255, 102, 0.3);
          transform: translateX(5px);
        }
        
        .badge {
          display: inline-block;
          font-size: 0.75rem;
          padding: 2px 8px;
          border-radius: 12px;
          margin-left: 8px;
          vertical-align: middle;
        }
        .badge-success { background: rgba(0,255,102,0.2); color: var(--neon-green); border: 1px solid var(--neon-green); }
      ` }} />
    </div>
  );
}
