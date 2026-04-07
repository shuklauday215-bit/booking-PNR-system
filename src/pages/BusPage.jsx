// import { useState } from 'react';
// import { Bus } from 'lucide-react';

// export default function BusPage() {
//   const [hovered, setHovered] = useState(false);

//   return (
//     <div className="page-wrapper bus-theme">
//       <div className="bg-video">
//         <div className="overlay"></div>
//         <div className="road-motion">
//           <div className="light-trail trail-red"></div>
//           <div className="light-trail trail-yellow"></div>
//         </div>
//       </div>

//       <div className="content-container container z-20 relative text-center">
//         <h1 className="hero-text text-warm">Highway Journeys</h1>
//         <p className="subtitle">Watch the cities go by with premium bus comfort</p>

//         <button 
//           className={`book-btn ${hovered ? 'ripple-active' : ''}`}
//           onMouseEnter={() => setHovered(true)}
//           onMouseLeave={() => setHovered(false)}
//         >
//           <span className="ripple-effect"></span>
//           <Bus className="btn-icon" /> Book Bus Ticket
//         </button>
//       </div>

//       <style dangerouslySetInnerHTML={{ __html: `
//         .bus-theme {
//           position: relative;
//           min-height: calc(100vh - 80px);
//           overflow: hidden;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           text-align: center;
//         }

//         .bg-video {
//           position: absolute;
//           inset: 0;
//           z-index: 10;
//           background: url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80') center/cover;
//         }
//         .overlay {
//           position: absolute;
//           inset: 0;
//           background: linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(255, 94, 0, 0.2));
//         }

//         /* Road & Light Trails Simulation */
//         .road-motion {
//           position: absolute;
//           bottom: 0; left: 0; width: 100%; height: 50%;
//           overflow: hidden;
//         }
//         .light-trail {
//           position: absolute;
//           bottom: 20%;
//           height: 4px;
//           border-radius: 4px;
//           filter: blur(2px);
//           opacity: 0.8;
//         }
//         .trail-red {
//           background: #ef4444; 
//           box-shadow: 0 0 10px #ef4444, 0 0 20px #ef4444;
//           width: 150px;
//           top: 30%;
//           animation: moveTrail 3s linear infinite;
//         }
//         .trail-yellow {
//           background: #f59e0b;
//           box-shadow: 0 0 10px #f59e0b, 0 0 20px #f59e0b;
//           width: 80px;
//           top: 40%;
//           animation: moveTrail 2s linear infinite reverse;
//         }

//         @keyframes moveTrail {
//           0% { left: -200px; opacity: 0; }
//           10% { opacity: 1; }
//           90% { opacity: 1; }
//           100% { left: 100%; opacity: 0; }
//         }

//         .text-warm {
//           font-size: clamp(3rem, 8vw, 6rem);
//           color: #fff;
//           text-shadow: 0 0 20px rgba(255, 94, 0, 0.8);
//           margin-bottom: 1rem;
//         }
//         .subtitle {
//           font-size: 1.5rem;
//           color: #fed7aa;
//           margin-bottom: 4rem;
//         }

//         .book-btn {
//           position: relative;
//           overflow: hidden;
//           font-size: 1.25rem;
//           padding: 1rem 3rem;
//           border-radius: 40px;
//           background: linear-gradient(45deg, #ea580c, #f59e0b);
//           color: white;
//           font-family: var(--font-heading);
//           display: flex;
//           align-items: center;
//           gap: 1rem;
//           margin: 0 auto;
//           box-shadow: 0 5px 15px rgba(234, 88, 12, 0.4);
//           transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
//         }

//         .book-btn:hover {
//           transform: translateY(-5px);
//           box-shadow: 0 8px 25px rgba(234, 88, 12, 0.6);
//         }
        
//         .ripple-effect {
//           position: absolute;
//           inset: 0;
//           border-radius: 40px;
//           box-shadow: 0 0 0 0 rgba(245, 158, 11, 0.6);
//         }

//         .book-btn.ripple-active .ripple-effect {
//           animation: rippleAnim 1s ease-out;
//         }
        
//         .btn-icon {
//           animation: bounce 2s infinite;
//         }

//         @keyframes rippleAnim {
//           0% { box-shadow: 0 0 0 0 rgba(245, 158, 11, 0.6); }
//           100% { box-shadow: 0 0 0 20px rgba(245, 158, 11, 0); }
//         }
//         @keyframes bounce {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-3px); }
//         }
//       ` }} />
//     </div>
//   );
// }

import { useState } from 'react';
import { Bus } from 'lucide-react';

export default function BusPage() {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="page-wrapper bus-theme">

      {/* Background */}
      <div className="bg-video">
        <div className="overlay"></div>

        <div className="road-motion">
          <div className="light-trail trail-red"></div>
          <div className="light-trail trail-yellow"></div>
        </div>
      </div>

      {/* Content */}
      <div className="content-container">
        <h1 className="hero-text">Highway Journeys</h1>
        <p className="subtitle">
          Watch the cities go by with premium bus comfort
        </p>

        <button 
          className={`book-btn ${hovered ? 'ripple-active' : ''}`}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onClick={() => window.open("https://www.redbus.in/?gad_source=1&gad_campaignid=22513880550&gclid=Cj0KCQjws83OBhD4ARIsACblj18_-_s3v2HBX0oGxpr5JR4QVn6r0hEcAqLBxzY2_KAYrAGNBOAyU1saAlKOEALw_wcB", "_blank")}
           
        >
          <span className="ripple-effect"></span>
          <Bus className="btn-icon" />
          Book Bus Ticket
        </button>
      </div>

      {/* Styles */}
      <style>{`
        .bus-theme {
          position: relative;
          min-height: 100vh;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Background */
        .bg-video {
          position: absolute;
          inset: 0;
          z-index: 0; /* FIXED */
          background: url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80') center/cover no-repeat;
          pointer-events: none;
        }

        .overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, rgba(0,0,0,0.8), rgba(255,94,0,0.3));
          z-index: 1;
        }

        /* Road Animation */
        .road-motion {
          position: absolute;
          bottom: 0;
          width: 100%;
          height: 50%;
        }

        .light-trail {
          position: absolute;
          height: 4px;
          border-radius: 4px;
          filter: blur(2px);
          opacity: 0.8;
        }

        .trail-red {
          background: #ef4444;
          box-shadow: 0 0 10px #ef4444;
          width: 150px;
          top: 30%;
          animation: moveTrail 3s linear infinite;
        }

        .trail-yellow {
          background: #f59e0b;
          box-shadow: 0 0 10px #f59e0b;
          width: 80px;
          top: 45%;
          animation: moveTrail 2s linear infinite reverse;
        }

        @keyframes moveTrail {
          0% { left: -200px; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { left: 100%; opacity: 0; }
        }

        /* Content */
        .content-container {
          position: relative;
          z-index: 10; /* FIXED */
          text-align: center;
          color: white;
          padding: 20px;
        }

        .hero-text {
          font-size: clamp(3rem, 8vw, 6rem);
          text-shadow: 0 0 20px rgba(255,94,0,0.8);
          margin-bottom: 1rem;
        }

        .subtitle {
          font-size: 1.5rem;
          color: #fed7aa;
          margin-bottom: 3rem;
        }

        /* Button */
        .book-btn {
          position: relative;
          overflow: hidden;
          font-size: 1.2rem;
          padding: 1rem 2.5rem;
          border-radius: 40px;
          background: linear-gradient(45deg, #ea580c, #f59e0b);
          color: white;
          display: flex;
          align-items: center;
          gap: 10px;
          margin: auto;
          cursor: pointer;
          border: none;
          transition: 0.3s;
        }

        .book-btn:hover {
          transform: translateY(-5px) scale(1.05);
        }

        .ripple-effect {
          position: absolute;
          inset: 0;
          border-radius: 40px;
        }

        .book-btn.ripple-active .ripple-effect {
          animation: ripple 1s ease-out;
        }

        @keyframes ripple {
          0% { box-shadow: 0 0 0 0 rgba(245,158,11,0.6); }
          100% { box-shadow: 0 0 0 20px rgba(245,158,11,0); }
        }

        .btn-icon {
          animation: bounce 2s infinite;
        }

        @keyframes bounce {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
      `}</style>
    </div>
  );
}