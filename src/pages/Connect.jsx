// import { useState } from 'react';
// import { Mail, Send, MessageCircle } from "lucide-react";
// import { 
//   FaInstagram, 
//   FaTwitter,
//   FaFacebook, 
//   FaLinkedin,
//   FaYoutube } from "react-icons/fa";

// export default function Connect() {
//   const [hoveredPlatform, setHoveredPlatform] = useState(null);

//  const platforms = [
//   { name: 'Instagram', icon: <FaInstagram size={32}/>, color: '#E1306C', desc: 'Photos & Stories' },
//   { name: 'Twitter (X)', icon: <FaTwitter size={32}/>, color: '#1DA1F2', desc: 'Updates & News' },
//   { name: 'Facebook', icon: <FaFacebook size={32}/>, color: '#4267B2', desc: 'Community Space' },
//   { name: 'LinkedIn', icon: <FaLinkedin size={32}/>, color: '#0077b5', desc: 'Business Network' },
//   { name: 'YouTube', icon: <FaYoutube size={32}/>, color: '#FF0000', desc: 'Travel Vlogs' },
//   { name: 'WhatsApp', icon: <MessageCircle size={32}/>, color: '#25D366', desc: 'Direct Support' },
//   { name: 'Telegram', icon: <Send size={32}/>, color: '#0088cc', desc: 'Broadcasts' },
//   { name: 'Email', icon: <Mail size={32}/>, color: '#ea4335', desc: 'Business Queries' }
// ];

//   return (
//     <div className="section-padding container text-center connect-wrapper relative">
//       <div className="bg-particles"></div>
      
//       <div className="relative z-10">
//         <h1 className="section-title mb-2">Connect With <span className="text-gradient">Algo Nijas</span></h1>
//         <p className="text-muted mb-5 max-w-2xl mx-auto">Stay connected with us on all platforms for the latest travel updates, offers, and support.</p>

//         <div className="social-grid mb-5">
//           {platforms.map((platform) => (
//             <a 
//               key={platform.name}
//               href="#"
//               className="social-card glass-panel"
//               onMouseEnter={() => setHoveredPlatform(platform.name)}
//               onMouseLeave={() => setHoveredPlatform(null)}
//               style={{
//                 '--hover-color': platform.color,
//                 boxShadow: hoveredPlatform === platform.name ? `0 10px 30px ${platform.color}40` : ''
//               }}
//             >
//               <div className="icon-wrapper" style={{ color: hoveredPlatform === platform.name ? platform.color : 'white' }}>
//                 {platform.icon}
//               </div>
//               <h3>{platform.name}</h3>
//               <p className="text-muted text-sm mt-2">{platform.desc}</p>
//             </a>
//           ))}
//         </div>

//         {/* Contact Form Section */}
//         <div className="contact-section glass-panel p-5 max-w-2xl mx-auto text-left">
//           <h2 className="mb-4 flex items-center gap-2"><MessageSquare /> Send us a Message</h2>
//           <form className="flex-col gap-4">
//             <div className="form-grid">
//               <input type="text" placeholder="Name" className="input-field" required />
//               <input type="email" placeholder="Email" className="input-field" required />
//             </div>
//             <input type="text" placeholder="Subject" className="input-field" required />
//             <textarea placeholder="Your Message..." className="input-field" rows="4" required></textarea>
//             <button type="submit" className="btn-primary form-btn p-3 text-center justify-center">
//               Submit Message
//             </button>
//           </form>
//         </div>
//       </div>

//       <style dangerouslySetInnerHTML={{ __html: `
//         .connect-wrapper {
//           min-height: calc(100vh - 80px);
//         }
        
//         .bg-particles {
//           position: absolute;
//           inset: 0;
//           background: radial-gradient(circle at center, rgba(178, 0, 255, 0.1) 0%, transparent 70%);
//           z-index: 0;
//         }

//         .max-w-2xl { max-width: 48rem; }
//         .mx-auto { margin-left: auto; margin-right: auto; }
//         .mb-2 { margin-bottom: 0.5rem; }
//         .mb-4 { margin-bottom: 2rem; }
//         .mb-5 { margin-bottom: 4rem; }
//         .mt-2 { margin-top: 0.5rem; }
//         .p-5 { padding: 3rem; }
//         .gap-2 { gap: 0.5rem; }
//         .text-left { text-align: left; }
//         .text-sm { font-size: 0.85rem; }
//         .items-center { align-items: center; }
//         .relative { position: relative; }
//         .z-10 { z-index: 10; }

//         .social-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
//           gap: 1.5rem;
//         }

//         .social-card {
//           padding: 2.5rem 1.5rem;
//           text-decoration: none;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
//           position: relative;
//           overflow: hidden;
//           background: rgba(20, 24, 38, 0.4);
//         }

//         .social-card::before {
//           content: '';
//           position: absolute;
//           top: 0; left: 0; right: 0; height: 3px;
//           background: var(--hover-color);
//           transform: scaleX(0);
//           transition: transform var(--transition-normal);
//         }

//         .social-card:hover {
//           transform: translateY(-10px);
//           border-color: rgba(255,255,255,0.2);
//         }
//         .social-card:hover::before {
//           transform: scaleX(1);
//         }

//         .icon-wrapper {
//           margin-bottom: 1rem;
//           transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
//         }
        
//         .social-card:hover .icon-wrapper {
//           transform: scale(1.3) rotate(5deg);
//           filter: drop-shadow(0 0 10px var(--hover-color));
//         }

//         .form-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 1rem;
//         }
//         @media (max-width: 600px) {
//           .form-grid { grid-template-columns: 1fr; }
//         }

//         .form-btn {
//           margin-top: 1rem;
//           width: 100%;
//           font-size: 1.1rem;
//         }
//       ` }} />
//     </div>
//   );
// }
import { useState } from 'react';
import { Mail, Send, MessageCircle, MessageSquare } from "lucide-react";
import { 
  FaInstagram, 
  FaTwitter,
  FaFacebook, 
  FaLinkedin,
  FaYoutube 
} from "react-icons/fa";

export default function Connect() {
  const [hoveredPlatform, setHoveredPlatform] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent Successfully 🚀");
  };

  const platforms = [
    { name: 'Instagram', icon: <FaInstagram size={32}/>, color: '#E1306C', link: 'https://instagram.com', desc: 'Photos & Stories' },
    { name: 'Twitter (X)', icon: <FaTwitter size={32}/>, color: '#1DA1F2', link: 'https://twitter.com', desc: 'Updates & News' },
    { name: 'Facebook', icon: <FaFacebook size={32}/>, color: '#4267B2', link: 'https://facebook.com', desc: 'Community Space' },
    { name: 'LinkedIn', icon: <FaLinkedin size={32}/>, color: '#0077b5', link: 'https://linkedin.com', desc: 'Business Network' },
    { name: 'YouTube', icon: <FaYoutube size={32}/>, color: '#FF0000', link: 'https://youtube.com', desc: 'Travel Vlogs' },
    { name: 'WhatsApp', icon: <MessageCircle size={32}/>, color: '#25D366', link: 'https://wa.me/', desc: 'Direct Support' },
    { name: 'Telegram', icon: <Send size={32}/>, color: '#0088cc', link: 'https://telegram.org', desc: 'Broadcasts' },
    { name: 'Email', icon: <Mail size={32}/>, color: '#ea4335', link: 'mailto:example@gmail.com', desc: 'Business Queries' }
  ];

  return (
    <div className="section-padding container text-center connect-wrapper relative">
      <div className="bg-particles"></div>
      
      <div className="relative z-10">
        <h1 className="section-title mb-2">
          Connect With <span className="text-gradient">Algo Nijas</span>
        </h1>

        <p className="text-muted mb-5 max-w-2xl mx-auto">
          Stay connected with us on all platforms for the latest travel updates, offers, and support.
        </p>

        {/* Social Grid */}
        <div className="social-grid mb-5">
          {platforms.map((platform) => (
            <a 
              key={platform.name}
              href={platform.link}
              target="_blank"
              rel="noreferrer"
              className="social-card glass-panel"
              onMouseEnter={() => setHoveredPlatform(platform.name)}
              onMouseLeave={() => setHoveredPlatform(null)}
              style={{
                '--hover-color': platform.color,
                boxShadow: hoveredPlatform === platform.name 
                  ? `0 10px 30px ${platform.color}40` 
                  : ''
              }}
            >
              <div 
                className="icon-wrapper" 
                style={{ color: hoveredPlatform === platform.name ? platform.color : 'white' }}
              >
                {platform.icon}
              </div>
              <h3>{platform.name}</h3>
              <p className="text-muted text-sm mt-2">{platform.desc}</p>
            </a>
          ))}
        </div>

        {/* Contact Form */}
        <div className="contact-section glass-panel p-5 max-w-2xl mx-auto text-left">
          <h2 className="mb-4 flex items-center gap-2">
            {/* <MessageSquare /> Send us a Message */}
            <button 
  onClick={() => window.open("https://wa.me/917771080348?text=Hello I need help", "_blank")}
>
  Send Message
</button>
          </h2>

          <form onSubmit={handleSubmit} className="flex-col gap-4">
            <div className="form-grid">
              <input type="text" placeholder="Name" className="input-field" required />
              <input type="email" placeholder="Email" className="input-field" required />
            </div>

            <input type="text" placeholder="Subject" className="input-field" required />

            <textarea 
              placeholder="Your Message..." 
              className="input-field" 
              rows="4" 
              required
            ></textarea>

            <button type="submit" className="btn-primary form-btn p-3 text-center justify-center">
              Submit Message 🚀
            </button>
          </form>
        </div>
      </div>

      {/* Styles */}
      <style dangerouslySetInnerHTML={{ __html: `
        .connect-wrapper {
          min-height: calc(100vh - 80px);
        }
        
        .bg-particles {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, rgba(178, 0, 255, 0.1) 0%, transparent 70%);
          z-index: 0;
        }

        .social-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 1.5rem;
        }

        .social-card {
          padding: 2.5rem 1.5rem;
          text-decoration: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          transition: 0.4s;
          position: relative;
          overflow: hidden;
          background: rgba(20, 24, 38, 0.4);
          border-radius: 16px;
        }

        .social-card:hover {
          transform: translateY(-10px) scale(1.05);
        }

        .icon-wrapper {
          margin-bottom: 1rem;
          transition: 0.4s;
        }

        .social-card:hover .icon-wrapper {
          transform: scale(1.3) rotate(5deg);
          filter: drop-shadow(0 0 10px var(--hover-color));
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        @media (max-width: 600px) {
          .form-grid { grid-template-columns: 1fr; }
        }

        .form-btn {
          margin-top: 1rem;
          width: 100%;
          font-size: 1.1rem;
        }
      ` }} />
    </div>
  );
}