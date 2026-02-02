import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const register = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", { name, email, password });
      alert("Registration successful");
      navigate("/");
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <form onSubmit={register}>
    <table>
      <h2>Register</h2>
      <tr><input placeholder="Name" onChange={(e) => setName(e.target.value)} /></tr>
      <tr><input placeholder="Email" onChange={(e) => setEmail(e.target.value)} /></tr>
      <tr><input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      /></tr>
      <tr><button>Register</button></tr>
      </table>
    </form>
  );
}
