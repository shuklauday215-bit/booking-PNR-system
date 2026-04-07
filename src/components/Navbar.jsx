import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Book My Ticket', path: '/book' },
    { name: 'PNR Search', path: '/pnr' },
    { name: 'Live Track', path: '/track' },
    { name: 'User', path: '/user' },
    { name: 'Connect', path: '/connect' }
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <Link to="/" className="logo-section">
          <Compass className="logo-icon" size={32} />
          <span className="logo-text">Algo Nijas</span>
        </Link>
        
        {/* Desktop Menu */}
        <div className="nav-links desktop-only">
          {navLinks.map((link) => (
            <Link 
              key={link.path}
              to={link.path} 
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
            >
              {link.name}
              <span className="hover-line"></span>
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <div className="mobile-toggle mobile-only">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="btn-icon">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Content */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-inner">
          {navLinks.map((link) => (
            <Link 
              key={link.path}
              to={link.path} 
              className={`mobile-nav-link ${location.pathname === link.path ? 'active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          height: 80px;
          display: flex;
          align-items: center;
          z-index: 1000;
          transition: var(--transition-normal);
          background: transparent;
        }
        .navbar.scrolled {
          background: rgba(7, 9, 15, 0.85);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.5);
        }
        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo-section {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .logo-icon {
          color: var(--neon-blue);
          animation: pulse 3s infinite;
        }
        .logo-text {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 800;
          background: linear-gradient(90deg, #fff, var(--neon-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .nav-links {
          display: flex;
          gap: 2rem;
          align-items: center;
        }
        .nav-link {
          font-weight: 500;
          font-size: 0.95rem;
          position: relative;
          color: var(--text-muted);
          padding: 0.5rem 0;
        }
        .nav-link:hover, .nav-link.active {
          color: #fff;
        }
        .hover-line {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 2px;
          background: var(--neon-blue);
          transform: scaleX(0);
          transform-origin: right;
          transition: transform var(--transition-fast);
          box-shadow: 0 0 10px var(--neon-blue);
        }
        .nav-link:hover .hover-line, .nav-link.active .hover-line {
          transform: scaleX(1);
          transform-origin: left;
        }
        
        .desktop-only { display: flex; }
        .mobile-only { display: none; }
        .mobile-menu { display: none; }

        @media (max-width: 900px) {
          .desktop-only { display: none; }
          .mobile-only { display: flex; }
          .mobile-menu {
            display: block;
            position: fixed;
            top: 80px; left: 0; right: 0;
            background: rgba(7, 9, 15, 0.95);
            backdrop-filter: blur(10px);
            border-bottom: 1px solid rgba(255,255,255,0.1);
            transform: translateY(-100%);
            opacity: 0;
            transition: var(--transition-normal);
            pointer-events: none;
            z-index: 999;
          }
          .mobile-menu.open {
            transform: translateY(0);
            opacity: 1;
            pointer-events: all;
          }
          .mobile-menu-inner {
            display: flex;
            flex-direction: column;
            padding: 1rem 2rem 2rem;
          }
          .mobile-nav-link {
            padding: 1rem 0;
            font-size: 1.1rem;
            border-bottom: 1px solid rgba(255,255,255,0.05);
            color: var(--text-muted);
          }
          .mobile-nav-link.active {
            color: var(--neon-blue);
          }
        }
      `}</style>
    </nav>
  );
}
