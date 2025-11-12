// // src/components/SignupForm.jsx

// import React, { useState } from "react";

// function SignupForm({ onSignup }) {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirm, setConfirm] = useState("");
//   const [error, setError] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!email || !password || !confirm) {
//       setError("Please fill in all fields.");
//       return;
//     }
//     if (password !== confirm) {
//       setError("Passwords do not match.");
//       return;
//     }
//     setError("");
//     onSignup && onSignup({ email, password });
//   };

//   return (
//     <form className="auth-form" onSubmit={handleSubmit}>
//       <h2>Sign Up</h2>
//       {error && <div className="auth-error">{error}</div>}
//       <input
//         type="email"
//         placeholder="Email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//         autoComplete="username"
//       />
//       <input
//         type="password"
//         placeholder="Password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//         autoComplete="new-password"
//       />
//       <input
//         type="password"
//         placeholder="Confirm Password"
//         value={confirm}
//         onChange={(e) => setConfirm(e.target.value)}
//         autoComplete="new-password"
//       />
//       <button type="submit" className="auth-btn">
//         Sign Up
//       </button>
//     </form>
//   );
// }

// export default SignupForm;
