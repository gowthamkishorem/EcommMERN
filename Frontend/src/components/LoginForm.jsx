// // src/components/LoginForm.jsx

// import React, { useState } from "react";

// function LoginForm({ onLogin }) {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleSubmit = e => {
//     e.preventDefault();
//     // Placeholder: Validate & call onLogin
//     if (!email || !password) {
//       setError("Please enter email and password.");
//       return;
//     }
//     setError("");
//     onLogin && onLogin({ email, password });
//   };

//   return (
//     <form className="auth-form" onSubmit={handleSubmit}>
//       <h2>Login</h2>
//       {error && <div className="auth-error">{error}</div>}
//       <input
//         type="email"
//         placeholder="Email"
//         value={email}
//         onChange={e => setEmail(e.target.value)}
//         autoComplete="username"
//       />
//       <input
//         type="password"
//         placeholder="Password"
//         value={password}
//         onChange={e => setPassword(e.target.value)}
//         autoComplete="current-password"
//       />
//       <button type="submit" className="auth-btn">Login</button>
//     </form>
//   );
// }

// export default LoginForm;
