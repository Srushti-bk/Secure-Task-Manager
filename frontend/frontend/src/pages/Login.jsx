import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <form onSubmit={login}>
    <table>
      <h2>Login</h2>
      <tr><input placeholder="Email" onChange={(e) => setEmail(e.target.value)} /></tr>
      <tr><input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      /></tr>
      <tr><button>Login</button></tr>
      <p onClick={() => navigate("/register")} style={{ cursor: "pointer" }}>
        New user? Register
      </p>
      </table>
    </form>
  );
}

