import React, { useState } from "react";
import { login } from "./ApiService";
import Logoo from "./assets/logoo.png";
import { useNavigate } from "react-router-dom";

function Login({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      setLoading(true);
      const res = await login({ username, password });
      if (res.data?.id) {
        setUser(res.data); 
        sessionStorage.setItem("user", JSON.stringify(res.data));

        // Redirection selon rôle
        if (res.data.role.toLowerCase().trim() === "responsable") {
          navigate("/admin-demandes");
        } else {
          navigate("/demande");
        }
      } else {
        alert("Login incorrect");
      }
    } catch (err) {
      alert("Login incorrect");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <img src={Logoo} alt="Logo" style={styles.logo} />

        <h1 style={styles.title}>Connexion</h1>

        <label style={styles.label}>Nom d'utilisateur</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={styles.input}
          placeholder="Username"
        />

        <label style={styles.label}>Mot de passe</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          placeholder="Password"
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          style={styles.button}
        >
          {loading ? "⏳ Connexion..." : "Se connecter"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    width: "100vw",
    height: "100vh",
    background: "linear-gradient(135deg, #3b82f6, #9333ea, #ec4899)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Segoe UI', sans-serif",
  },

  card: {
    width: "420px",
    background: "rgba(0,0,0,0.6)",
    borderRadius: "24px",
    padding: "50px 40px",
    backdropFilter: "blur(20px)",
    boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
    color: "#fff",
    textAlign: "center",
  },

  logo: {
    width: "110px",
    marginBottom: "25px",
  },

  title: {
    fontSize: "32px",
    fontWeight: "800",
    marginBottom: "30px",
  },

  label: {
    display: "block",
    textAlign: "left",
    marginBottom: "6px",
    fontSize: "14px",
    opacity: 0.8,
  },

  input: {
    width: "100%",
    padding: "14px",
    borderRadius: "14px",
    border: "none",
    marginBottom: "20px",
    background: "rgba(255,255,255,0.95)",
    color: "#000",
    fontSize: "15px",
  },

  button: {
    width: "100%",
    padding: "16px",
    borderRadius: "30px",
    border: "none",
    fontSize: "18px",
    fontWeight: "700",
    color: "#fff",
    background: "linear-gradient(135deg, #6366f1, #ec4899)",
    boxShadow: "0 0 25px rgba(236,72,153,0.8)",
    cursor: "pointer",
    marginTop: "10px",
  },
};

export default Login;
