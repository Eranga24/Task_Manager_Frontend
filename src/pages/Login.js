import { useState } from "react";
import API from "../api/api";
import { useNavigate, Link } from "react-router-dom";

import bg from "../assets/dedicated-businessman-working-late-laptop-dark-office.jpg";


function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async () => {
    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);

      alert("Login Successful");
      navigate("/dashboard");
    } catch (err) {
      alert("Login Failed");
      console.error(err);
    }
  };

  return (
  <div
    className="login-page"
    style={{
      backgroundImage: `url(${bg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <div className="login-box">
      <h1>Task Manager Login</h1>

      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={loginUser}>Login</button>

      <p>
        No account? <Link to="/register">Register</Link>
      </p>
    </div>
  </div>
);
}

export default Login;