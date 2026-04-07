// import { useState } from 'react';
// import { Train } from 'lucide-react';


// export default function TrainPage() {
//   const [hovered, setHovered] = useState(false);


//   return (
//     <div className="page-wrapper train-theme">
//       <div className="bg-video">
//         <div className="overlay"></div>
//         <div className="track-motion"></div>
//         <div className="smoke"></div>
//         <div className="smoke smoke-2"></div>
//       </div>

//       <div className="content-container container flex-center flex-col z-20 relative">
//         <h1 className="hero-text metallic-text">Cinematic Railways</h1>
//         <p className="subtitle">Experience the metallic charm of old and new railway journeys</p>

//         <button 
//           className={`book-btn ${hovered ? 'light-streak' : ''}`}
//           onMouseEnter={() => setHovered(true)}
//           onMouseLeave={() => setHovered(false)}
//         >
//           <span className="streak"></span>
//           <Train className="btn-icon" /> Book Train Ticket
//         </button>
//       </div>

//       <style dangerouslySetInnerHTML={{ __html: `
//         .train-theme {
//           position: relative;
//           min-height: calc(100vh - 80px);
//           overflow: hidden;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           text-align: center;
//           background: #111;
//         }

//         .bg-video {
//           position: absolute;
//           inset: 0;
//           z-index: 10;
//           background: url('https://images.unsplash.com/photo-1541819779313-568ea84620a2?auto=format&fit=crop&q=80') center/cover;
//         }
//         .overlay {
//           position: absolute;
//           inset: 0;
//           background: linear-gradient(to bottom, rgba(17, 17, 17, 0.4), var(--bg-dark));
//         }

//         /* Track Motion Simulation */
//         .track-motion {
//           position: absolute;
//           bottom: 0; left: 0; right: 0; height: 30vh;
//           background: repeating-linear-gradient(
//             0deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px
//           );
//           transform: perspective(500px) rotateX(60deg);
//           transform-origin: bottom center;
//           animation: moveTracks 1s linear infinite;
//           opacity: 0.5;
//         }
//         @keyframes moveTracks {
//           from { background-position: 0 0; }
//           to { background-position: 0 40px; }
//         }

//         /* Smoke effect */
//         .smoke {
//           position: absolute;
//           bottom: -50px;
//           left: 50%;
//           width: 200px;
//           height: 200px;
//           background: radial-gradient(circle, rgba(160, 160, 160, 0.4) 0%, transparent 70%);
//           border-radius: 50%;
//           filter: blur(20px);
//           animation: smokeAnim 6s infinite ease-out;
//         }
//         .smoke-2 {
//           left: 45%;
//           animation-delay: 3s;
//         }
//         @keyframes smokeAnim {
//           0% { transform: translateX(-50%) scale(1) translateY(0); opacity: 0.8; }
//           100% { transform: translateX(100px) scale(3) translateY(-400px); opacity: 0; }
//         }

//         .metallic-text {
//           font-size: clamp(3rem, 8vw, 6rem);
//           background: linear-gradient(to bottom, #d4d4d8 0%, #3f3f46 100%);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
//           margin-bottom: 1rem;
//         }
//         .subtitle {
//           font-size: 1.5rem;
//           color: #a1a1aa;
//           margin-bottom: 3rem;
//         }

//         .book-btn {
          
//           position: relative;
//           overflow: hidden;
//           font-size: 1.25rem;
//           padding: 1rem 3rem;
//           background: #27272a;
//           color: #d4d4d8;
//           border: 1px solid #52525b;
//           border-radius: 0px; /* Metallic rigid look */
//           font-family: var(--font-heading);
//           display: flex;
//           align-items: center;
//           gap: 1rem;
//           margin: 0 auto;
//           transition: var(--transition-fast);
//         }
        
//         .streak {
//           position: absolute;
//           top: 0; left: -100%;
//           width: 50%; height: 100%;
//           background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
//           transform: skewX(-20deg);
//         }

//         .book-btn.light-streak .streak {
//           animation: streakAnim 0.6s forwards;
//         }

//         @keyframes streakAnim {
//           0% { left: -100%; }
//           100% { left: 200%; }
//         }

//         .book-btn:hover {
//           background: #3f3f46;
//           color: white;
//           border-color: #d4d4d8;
//           box-shadow: 0 0 20px rgba(255,255,255,0.2);
//         }

//         .btn-icon {
//           transition: transform 0.3s;
//         }
//         .book-btn:hover .btn-icon {
//           transform: translateX(5px);
//         }
//       ` }} />
//     </div>
//   );
// }

import { useState } from 'react';
import { Train } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function TrainPage() {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="page-wrapper train-theme">

      {/* Background */}
      <div className="bg-video">
        <div className="overlay"></div>
        <div className="track-motion"></div>
        <div className="smoke"></div>
        <div className="smoke smoke-2"></div>
      </div>

      {/* Content */}
      <div className="content-container">
        <h1 className="hero-text metallic-text">Cinematic Railways</h1>
        <p className="subtitle">
          Experience the metallic charm of old and new railway journeys
        </p>

       <button 
  className={`book-btn ${hovered ? 'light-streak' : ''}`}
  onMouseEnter={() => setHovered(true)}
  onMouseLeave={() => setHovered(false)}
  onClick={() => window.open("https://www.irctc.co.in/nget/train-search", "_blank")}
>
          <span className="streak"></span>
          <Train className="btn-icon" /> Book Train Ticket
        </button>
      </div>

      {/* Styles */}
      <style>{`
        .train-theme {
          position: relative;
          min-height: 100vh;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          background: #111;
        }

        /* Background FIX */
        .bg-video {
          position: absolute;
          inset: 0;
          z-index: 0; /* FIXED */
          background: url('https://images.unsplash.com/photo-1541819779313-568ea84620a2?auto=format&fit=crop&q=80') center/cover no-repeat;
          pointer-events: none;
        }

        .overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, rgba(17, 17, 17, 0.5), rgba(0,0,0,0.9));
          z-index: 1;
        }

        /* Track Motion */
        .track-motion {
          position: absolute;
          bottom: 0;
          width: 100%;
          height: 30vh;
          background: repeating-linear-gradient(
            0deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px
          );
          transform: perspective(500px) rotateX(60deg);
          animation: moveTracks 1s linear infinite;
          opacity: 0.5;
        }

        @keyframes moveTracks {
          from { background-position: 0 0; }
          to { background-position: 0 40px; }
        }

        /* Smoke */
        .smoke {
          position: absolute;
          bottom: -50px;
          left: 50%;
          width: 200px;
          height: 200px;
          background: radial-gradient(circle, rgba(160,160,160,0.4), transparent);
          border-radius: 50%;
          filter: blur(20px);
          animation: smokeAnim 6s infinite ease-out;
        }

        .smoke-2 {
          left: 45%;
          animation-delay: 3s;
        }

        @keyframes smokeAnim {
          0% { transform: translateX(-50%) scale(1) translateY(0); opacity: 0.8; }
          100% { transform: translateX(100px) scale(3) translateY(-400px); opacity: 0; }
        }

        /* Content */
        .content-container {
          position: relative;
          z-index: 10; /* FIXED */
          color: white;
          padding: 20px;
        }

        .metallic-text {
          font-size: clamp(3rem, 8vw, 6rem);
          background: linear-gradient(to bottom, #d4d4d8, #3f3f46);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 1rem;
        }

        .subtitle {
          font-size: 1.5rem;
          color: #a1a1aa;
          margin-bottom: 3rem;
        }

        /* Button */
        .book-btn {
          position: relative;
          overflow: hidden;
          font-size: 1.2rem;
          padding: 1rem 2.5rem;
          background: #27272a;
          color: #d4d4d8;
          border: 1px solid #52525b;
          border-radius: 6px;
          display: flex;
          align-items: center;
          gap: 10px;
          margin: auto;
          cursor: pointer;
          transition: 0.3s;
        }

        .book-btn:hover {
          background: #3f3f46;
          color: white;
          box-shadow: 0 0 20px rgba(255,255,255,0.2);
        }

        .streak {
          position: absolute;
          top: 0;
          left: -100%;
          width: 50%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
          transform: skewX(-20deg);
        }

        .book-btn.light-streak .streak {
          animation: streakAnim 0.6s forwards;
        }

        @keyframes streakAnim {
          0% { left: -100%; }
          100% { left: 200%; }
        }

        .btn-icon {
          transition: transform 0.3s;
        }

        .book-btn:hover .btn-icon {
          transform: translateX(5px);
        }
      `}</style>
    </div>
  );
}
