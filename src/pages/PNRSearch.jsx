import { useState } from 'react';
import { Search, Loader2, AlertCircle, CheckCircle2, Train, Plane, Bus } from 'lucide-react';

export default function PNRSearch() {
  const [pnr, setPnr] = useState('');
  const [type, setType] = useState('train');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    // Basic Validation
    if (!pnr || pnr.length < 5) {
      setError('Please enter a valid PNR number (min 5 characters).');
      return;
    }

    setLoading(true);

    // Simulate API Call
    setTimeout(() => {
      setLoading(false);
      if (pnr === 'ERROR123') {
        setError('PNR not found or invalid format.');
      } else {
        setResult({
          pnr: pnr.toUpperCase(),
          status: 'Confirmed',
          seat: type === 'flight' ? '12A' : type === 'train' ? 'B1-45' : 'Ac-Sleeper 5',
          passenger: 'John Doe',
          date: new Date().toLocaleDateString()
        });
      }
    }, 2000);
  };

  return (
    <div className="section-padding container">
      <div className="pnr-container mx-auto">
        <h1 className="text-center mb-2 section-title">PNR <span className="text-gradient">Status</span></h1>
        <p className="text-center text-muted mb-5">Check the current status of your ticket.</p>

        <div className="glass-panel p-5 mx-auto max-w-xl">
          <form onSubmit={handleSearch}>
            
            {/* Type Selector */}
            <div className="type-selector flex mb-4">
              <button type="button" className={`type-btn flex-1 ${type === 'flight' ? 'active' : ''}`} onClick={() => setType('flight')}>
                <Plane size={18} /> Flight
              </button>
              <button type="button" className={`type-btn flex-1 ${type === 'train' ? 'active' : ''}`} onClick={() => setType('train')}>
                <Train size={18} /> Train
              </button>
              <button type="button" className={`type-btn flex-1 ${type === 'bus' ? 'active' : ''}`} onClick={() => setType('bus')}>
                <Bus size={18} /> Bus
              </button>
            </div>

            <div className="input-group mb-4 relative">
              <input 
                type="text" 
                className="input-field pnr-input" 
                placeholder={`Enter ${type} PNR number`}
                value={pnr}
                onChange={(e) => setPnr(e.target.value)}
              />
              <div className="glow-effect"></div>
            </div>

            <button type="submit" className="btn-primary w-full flex-center pnr-btn" disabled={loading}>
              {loading ? <Loader2 className="spin" size={20} /> : <Search size={20} />}
              {loading ? 'Searching Algorithm...' : 'Check Status'}
            </button>
          </form>

          {/* Messages */}
          {error && (
            <div className="alert error-alert animate-fade-in mt-4 flex items-center gap-2">
              <AlertCircle size={20} /> {error}
            </div>
          )}

          {result && (
            <div className="result-card animate-fade-in mt-4">
              <div className="result-header flex-between mb-3">
                <span className="success-badge flex items-center gap-1"><CheckCircle2 size={16} /> Confirmed</span>
                <span className="text-muted text-sm">Date: {result.date}</span>
              </div>
              <div className="result-body">
                <div className="result-row"><span className="text-muted">PNR Number:</span> <strong>{result.pnr}</strong></div>
                <div className="result-row"><span className="text-muted">Passenger:</span> <strong>{result.passenger}</strong></div>
                <div className="result-row"><span className="text-muted">Seat/Berth:</span> <strong>{result.seat}</strong></div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .pnr-container {
          min-height: 70vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .max-w-xl { max-width: 36rem; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .p-5 { padding: 2.5rem; }
        .w-full { width: 100%; justify-content: center; }
        .mb-4 { margin-bottom: 2rem; }
        .mt-4 { margin-top: 1.5rem; }
        .gap-1 { gap: 0.25rem; }
        .gap-2 { gap: 0.5rem; }
        .items-center { align-items: center; }

        .type-selector {
          background: rgba(0,0,0,0.3);
          border-radius: 8px;
          padding: 4px;
          gap: 4px;
        }
        .type-btn {
          display: flex; align-items: center; justify-content: center; gap: 8px;
          padding: 10px;
          color: var(--text-muted);
          border-radius: 6px;
          font-weight: 500;
          transition: all 0.3s;
        }
        .type-btn:hover { color: white; background: rgba(255,255,255,0.05); }
        .type-btn.active {
          color: var(--text-main);
          background: var(--bg-panel-hover);
          box-shadow: 0 4px 10px rgba(0,0,0,0.2);
        }

        .pnr-input {
          font-size: 1.25rem;
          padding: 1rem 1.5rem;
          text-align: center;
          letter-spacing: 2px;
          text-transform: uppercase;
          position: relative;
          z-index: 2;
        }
        
        .input-group:focus-within .glow-effect {
          position: absolute;
          inset: -2px;
          background: linear-gradient(90deg, var(--neon-blue), var(--neon-purple), var(--neon-blue));
          background-size: 200% auto;
          filter: blur(8px);
          z-index: 0;
          border-radius: 10px;
          animation: gradientMove 2s linear infinite;
        }

        @keyframes gradientMove {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }

        .pnr-btn {
          font-size: 1.1rem;
          padding: 1rem;
        }
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { 100% { transform: rotate(360deg); } }

        .alert {
          padding: 1rem;
          border-radius: 8px;
          font-weight: 500;
        }
        .error-alert {
          background: rgba(239, 68, 68, 0.1);
          color: #f87171;
          border: 1px solid rgba(239, 68, 68, 0.2);
        }

        .result-card {
          background: rgba(0,255,102,0.05);
          border: 1px solid rgba(0,255,102,0.2);
          border-radius: 12px;
          padding: 1.5rem;
        }
        .success-badge {
          color: var(--neon-green);
          font-weight: 600;
        }
        .result-row {
          display: flex;
          justify-content: space-between;
          padding: 0.5rem 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .result-row:last-child { border-bottom: none; }
      ` }} />
    </div>
  );
}
