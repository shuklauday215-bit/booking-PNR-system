// // import { useState } from 'react';
// // import { Mail, Lock, User as UserIcon, Phone, ArrowRight } from 'lucide-react';

// // export default function UserAuth() {
// //   const [view, setView] = useState('login'); // 'login' | 'signup' | 'forgot'

// //  const handleSubmit = (e) => {
// //   e.preventDefault();

// //   const formData = new FormData(e.target);
// //   const data = Object.fromEntries(formData);

// //   console.log(data);
// // };

// //   return (
// //     <div className="auth-wrapper flex-center">
// //       <div className="animated-bg">
// //         <div className="glow-blob blob-1"></div>
// //         <div className="glow-blob blob-2"></div>
// //       </div>

// //       <div className="auth-container glass-panel animate-fade-in relative z-10">
        
// //         {/* Toggle between views */}
// //         <div className="auth-header text-center mb-4">
// //           <h2 className="text-gradient mb-2">
// //             {view === 'login' && 'Welcome Back'}
// //             {view === 'signup' && 'Join Algo Nijas'}
// //             {view === 'forgot' && 'Reset Password'}
// //           </h2>
// //           <p className="text-muted text-sm">
// //             {view === 'login' && 'Enter your credentials to access your account'}
// //             {view === 'signup' && 'Create your travel account in seconds'}
// //             {view === 'forgot' && 'We will send you instructions to reset your password'}
// //           </p>
// //         </div>

// //         <form onSubmit={handleSubmit} className="auth-form flex-col gap-4">
// //            {view === 'signup' && (
// //              <div className="input-group">
// //                <UserIcon className="input-icon" size={18} />
// //                <input type="text" placeholder="Full Name" required className="input-field with-icon" />
// //              </div>
// //            )}

// //            <div className="input-group">
// //              <Mail className="input-icon" size={18} />
// //              <input type="email" placeholder="Email Address" required autoFocus className="input-field with-icon" />
// //            </div>

// //            {view === 'signup' && (
// //              <div className="input-group">
// //                <Phone className="input-icon" size={18} />
// //                <input type="tel" placeholder="Phone Number (Optional)" className="input-field with-icon" />
// //              </div>
// //            )}

// //            {view !== 'forgot' && (
// //              <div className="input-group">
// //                <Lock className="input-icon" size={18} />
// //                <input type="password" placeholder="Password" required className="input-field with-icon" />
// //              </div>
// //            )}

// //            {view === 'signup' && (
// //              <div className="input-group">
// //                <Lock className="input-icon" size={18} />
// //                <input type="password" placeholder="Confirm Password" required className="input-field with-icon" />
// //              </div>
// //            )}

// //            {view === 'login' && (
// //              <div className="text-right">
// //                 <button type="button" className="text-link text-sm" onClick={() => setView('forgot')}>
// //                   Forgot Password?
// //                 </button>
// //              </div>
// //            )}

// //            <button type="submit" className="btn-primary w-full flex-center justify-between mt-2 auth-btn">
// //              <span>
// //                {view === 'login' && 'Login'}
// //                {view === 'signup' && 'Sign Up'}
// //                {view === 'forgot' && 'Send Reset Link'}
// //              </span>
// //              <ArrowRight size={18} />
// //            </button>
// //         </form>

// //         <div className="auth-footer text-center text-sm mt-5">
// //            {view === 'login' ? (
// //              <p>Don't have an account? <button className="text-link" onClick={() => setView('signup')}>Sign Up</button></p>
// //            ) : view === 'signup' ? (
// //              <p>Already have an account? <button className="text-link" onClick={() => setView('login')}>Login</button></p>
// //            ) : (
// //              <p>Remember your password? <button className="text-link" onClick={() => setView('login')}>Back to Login</button></p>
// //            )}
// //         </div>

// //       </div>

// //       <style dangerouslySetInnerHTML={{ __html: `
// //         .auth-wrapper {
// //           min-height: calc(100vh - 80px);
// //           position: relative;
// //           overflow: hidden;
// //           padding: 2rem;
// //         }

// //         /* Animated Background Globs */
// //         .animated-bg {
// //           position: absolute;
// //           inset: 0;
// //           overflow: hidden;
// //           z-index: 0;
// //         }
// //         .glow-blob {
// //           position: absolute;
// //           width: 600px;
// //           height: 600px;
// //           border-radius: 50%;
// //           filter: blur(100px);
// //           opacity: 0.3;
// //           animation: floatBlob 10s infinite alternate cubic-bezier(0.4, 0, 0.2, 1);
// //         }
// //         .blob-1 {
// //           background: var(--neon-blue);
// //           top: -20%; left: -10%;
// //         }
// //         .blob-2 {
// //           background: var(--neon-purple);
// //           bottom: -20%; right: -10%;
// //           animation-direction: alternate-reverse;
// //           animation-delay: 2s;
// //         }

// //         @keyframes floatBlob {
// //           0% { transform: translate(0, 0) scale(1); }
// //           50% { transform: translate(100px, 50px) scale(1.1); }
// //           100% { transform: translate(50px, 150px) scale(0.9); }
// //         }

// //         .auth-container {
// //           width: 100%;
// //           max-width: 450px;
// //           padding: 3rem 2.5rem;
// //           background: rgba(10, 14, 23, 0.7);
// //           box-shadow: 0 20px 50px rgba(0,0,0,0.5);
// //         }

// //         .mb-2 { margin-bottom: 0.5rem; }
// //         .mb-4 { margin-bottom: 2rem; }
// //         .mt-2 { margin-top: 1rem; }
// //         .mt-5 { margin-top: 2.5rem; }
// //         .gap-4 { display: flex; gap: 1.25rem; }
// //         .text-center { text-align: center; }
// //         .text-right { text-align: right; }
// //         .text-sm { font-size: 0.875rem; }
// //         .w-full { width: 100%; }
// //         .justify-between { justify-content: space-between; }
// //         .z-10 { z-index: 10; }

// //         .input-group {
// //           position: relative;
// //         }
// //         .input-icon {
// //           position: absolute;
// //           left: 1rem;
// //           top: 50%;
// //           transform: translateY(-50%);
// //           color: var(--text-muted);
// //           transition: color var(--transition-fast);
// //         }
// //         .input-field.with-icon {
// //           padding-left: 3rem;
// //           height: 54px;
// //           font-size: 1rem;
// //         }
// //         .input-group:focus-within .input-icon {
// //           color: var(--neon-blue);
// //         }

// //         .text-link {
// //           color: var(--neon-blue);
// //           text-decoration: none;
// //           font-weight: 500;
// //           transition: var(--transition-fast);
// //         }
// //         .text-link:hover {
// //           color: #fff;
// //           text-shadow: 0 0 10px rgba(0, 240, 255, 0.5);
// //         }

// //         .auth-btn {
// //           height: 54px;
// //           font-size: 1.1rem;
// //         }
// //       ` }} />
// //     </div>
// //   );
// // }
// import { useState } from 'react';
// import { Mail, Lock, User as UserIcon, Phone, ArrowRight } from 'lucide-react';

// export default function UserAuth() {
//   const [view, setView] = useState('login');
//   const [showPassword, setShowPassword] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const formData = new FormData(e.target);
//     const data = Object.fromEntries(formData);

//     // Password match check
//     if (view === "signup" && data.password !== data.confirmPassword) {
//       alert("Passwords do not match ❌");
//       return;
//     }

//     console.log("Form Data:", data);

//     alert(`${view.toUpperCase()} SUCCESS ✅`);
//   };

//   return (
//     <div className="auth-wrapper flex-center">
//       <div className="animated-bg">
//         <div className="glow-blob blob-1"></div>
//         <div className="glow-blob blob-2"></div>
//       </div>

//       <div className="auth-container glass-panel relative z-10">
        
//         <div className="auth-header text-center mb-4">
//           <h2 className="text-gradient mb-2">
//             {view === 'login' && 'Welcome Back'}
//             {view === 'signup' && 'Join Algo Nijas'}
//             {view === 'forgot' && 'Reset Password'}
//           </h2>
//           <p className="text-muted text-sm">
//             {view === 'login' && 'Enter your credentials'}
//             {view === 'signup' && 'Create your account'}
//             {view === 'forgot' && 'Reset your password'}
//           </p>
//         </div>

//         <form onSubmit={handleSubmit} className="flex-col gap-4">

//           {view === 'signup' && (
//             <div className="input-group">
//               <UserIcon className="input-icon" size={18} />
//               <input name="name" type="text" placeholder="Full Name" required className="input-field with-icon" />
//             </div>
//           )}

//           <div className="input-group">
//             <Mail className="input-icon" size={18} />
//             <input name="email" type="email" placeholder="Email" required className="input-field with-icon" />
//           </div>

//           {view === 'signup' && (
//             <div className="input-group">
//               <Phone className="input-icon" size={18} />
//               <input name="phone" type="tel" placeholder="Phone (Optional)" className="input-field with-icon" />
//             </div>
//           )}

//           {view !== 'forgot' && (
//             <div className="input-group">
//               <Lock className="input-icon" size={18} />
//               <input 
//                 name="password"
//                 type={showPassword ? "text" : "password"} 
//                 placeholder="Password" 
//                 required 
//                 className="input-field with-icon"
//               />
//               <span 
//                 onClick={() => setShowPassword(!showPassword)}
//                 style={{ position: "absolute", right: "1rem", top: "50%", transform: "translateY(-50%)", cursor: "pointer", color: "#aaa" }}
//               >
//                 👁️
//               </span>
//             </div>
//           )}

//           {view === 'signup' && (
//             <div className="input-group">
//               <Lock className="input-icon" size={18} />
//               <input 
//                 name="confirmPassword"
//                 type="password" 
//                 placeholder="Confirm Password" 
//                 required 
//                 className="input-field with-icon" 
//               />
//             </div>
//           )}

//           {view === 'login' && (
//             <div className="text-right">
//               <button type="button" className="text-link text-sm" onClick={() => setView('forgot')}>
//                 Forgot Password?
//               </button>
//             </div>
//           )}

//           <button type="submit" className="btn-primary w-full flex-center justify-between mt-2 auth-btn">
//             <span>
//               {view === 'login' && 'Login'}
//               {view === 'signup' && 'Sign Up'}
//               {view === 'forgot' && 'Send Reset Link'}
//             </span>
//             <ArrowRight size={18} />
//           </button>

//         </form>

//         <div className="text-center text-sm mt-5">
//           {view === 'login' ? (
//             <p>Don't have an account? <button className="text-link" onClick={() => setView('signup')}>Sign Up</button></p>
//           ) : view === 'signup' ? (
//             <p>Already have an account? <button className="text-link" onClick={() => setView('login')}>Login</button></p>
//           ) : (
//             <p>Back to <button className="text-link" onClick={() => setView('login')}>Login</button></p>
//           )}
//         </div>

//       </div>
//     </div>
//   );
// }


import { useState, useEffect } from "react";
import { User, Mail, Phone, Lock, Edit, Save } from "lucide-react";


export default function Profile() {
  const [user, setUser] = useState({});
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) setUser(savedUser);
  }, []);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    localStorage.setItem("user", JSON.stringify(user));
    setEditMode(false);
    alert("Profile Updated ✅");
  };

  const handlePasswordChange = () => {
    const newPass = prompt("Enter new password");
    if (newPass) {
      const updatedUser = { ...user, password: newPass };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);
      alert("Password Updated 🔐");
    }
  };

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    window.location.reload();
  };

  return (
    <div className="profile-wrapper flex-center">
      <div className="profile-card glass-panel">

        <h2 className="text-gradient text-center mb-4">My Profile 👤</h2>

        {/* Name */}
        <div className="input-group">
          <User size={18} />
          <input
            name="name"
            value={user.name || ""}
            onChange={handleChange}
            disabled={!editMode}
            className="input-field"
          />
        </div>

        {/* Email */}
        <div className="input-group">
          <Mail size={18} />
          <input
            name="email"
            value={user.email || ""}
            disabled
            className="input-field"
          />
        </div>

        {/* Phone */}
        <div className="input-group">
          <Phone size={18} />
          <input
            name="phone"
            value={user.phone || ""}
            onChange={handleChange}
            disabled={!editMode}
            className="input-field"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-4">

          {!editMode ? (
            <button className="btn-primary" onClick={() => setEditMode(true)}>
              <Edit size={16}/> Edit
            </button>
          ) : (
            <button className="btn-primary" onClick={handleSave}>
              <Save size={16}/> Save
            </button>
          )}

          <button className="btn-secondary" onClick={handlePasswordChange}>
            <Lock size={16}/> Change Password
          </button>

          <button className="btn-danger" onClick={logout}>
            Logout 🚪
          </button>
        </div>

      </div>

      <style>{`
        .profile-wrapper {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: radial-gradient(circle at top, #0f172a, #020617);
        }

        .profile-card {
          padding: 2rem;
          width: 100%;
          max-width: 400px;
          border-radius: 20px;
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(20px);
        }

        .input-group {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 1rem;
        }

        .input-field {
          flex: 1;
          padding: 0.7rem;
          border-radius: 10px;
          border: none;
          outline: none;
          background: rgba(255,255,255,0.1);
          color: white;
        }

        .btn-primary {
          background: linear-gradient(45deg, #00f0ff, #7b2ff7);
          padding: 0.6rem 1rem;
          border-radius: 10px;
          border: none;
          color: white;
          cursor: pointer;
        }

        .btn-secondary {
          background: #1e293b;
          padding: 0.6rem 1rem;
          border-radius: 10px;
          color: white;
          border: none;
          cursor: pointer;
        }

        .btn-danger {
          background: #ef4444;
          padding: 0.6rem 1rem;
          border-radius: 10px;
          color: white;
          border: none;
          cursor: pointer;
        }

        .text-gradient {
          background: linear-gradient(90deg, #00f0ff, #7b2ff7);
          -webkit-background-clip: text;
          color: transparent;
        }
      `}</style>
    </div>
  );
}