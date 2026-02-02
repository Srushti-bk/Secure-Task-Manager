import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div>
      <h1>Dashboard</h1>
      <button onClick={() => navigate("/tasks")}>Go to Tasks</button>
      <br />
      <button onClick={logout}>Logout</button>
    </div>
  );
}
