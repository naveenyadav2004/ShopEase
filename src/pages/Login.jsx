
import { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === "" || password === "") {
      setMessage("Please fill all fields!");
    } 
    else if (!email.includes("@")) {
      setMessage("Please enter a valid email!");
    }
    else if (password.length < 6) {
      setMessage("Password must be at least 6 characters!");
    }
    else {
      setMessage("Login successful! Welcome to ShopEase.");
    }
  };

  return (
    <div className="login">
      <h1>Login to ShopEase</h1>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>

      <p style={{
        color: message.includes("successful") ? "green" : "red",
        marginTop: "15px"
      }}>
        {message}
      </p>
    </div>
  );
}

export default Login;
