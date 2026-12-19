import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  // const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    if (email === "" || password === "") {
      setMessage("Please fill all fields");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      if (!response.ok) {
        throw new Error("Server response error");
      }

      const data = await response.json();

      console.log("Entered Email:", email);
      console.log("Password received:", password);
      console.log("Backend Response:", data);

      setMessage(data.message);
    } catch (error) {
      console.log("Backend Error:", error);
      setMessage("Backend connection failed");
    }
  }
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Login Page</h1>
        <form onSubmit={handleLogin}>
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login</button>
        </form>
        <p className="message ">{message}</p>

        <p className="message">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
