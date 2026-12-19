
import { useState } from "react";
import { Link } from "react-router-dom";

function Signup() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");


async function handleSignup(e) {
  e.preventDefault();

  if (password.length < 6) {
    setMessage("Password must be at least 6 characters");
    return;
  }
  console.log("Signup button clicked!");

  try {
    const response = await fetch("http://localhost:5000/api/signup", {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        name: name,
        email: email,
        password: password
      })
    });

    const data = await response.json();

    setMessage(data.message);

    console.log("Backend Response:", data);

  } catch (error) {
    setMessage("Server connection failed!");
    console.log("Signup Error:", error);
  }
}


  return (
    <div className="auth-container">
      <div className="auth-card">

      <h1>Signup Page</h1>

      <form onSubmit={handleSignup}>
        <label>Name</label>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <br /><br />
        <label>Email</label>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br /><br />
        <label>Password</label>
        <input
          type="password"
          placeholder="Create Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          />

        <br /><br />

        <button type="submit">Create Account</button>

      </form>

      <p>{message}</p>
<p className="message">
     Already have an account? <Link to="/">Login Page</Link>
</p>
          </div>
    </div>
  );
}

export default Signup;
