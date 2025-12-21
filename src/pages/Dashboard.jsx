import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token"); // store JWT at login
    if (!token) return navigate("/login");

    fetch("http://localhost:3000/api/admin/dashboard", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          navigate("/login"); // redirect if not admin
        } else {
          setMessage(data.message);
        }
      });
  }, [navigate]);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <p>{message}</p>
    </div>
  );
}
