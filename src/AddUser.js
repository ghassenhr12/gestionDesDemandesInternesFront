import React, { useState } from "react";
import { addUser } from "./ApiService";

function AddUser() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "employe",
    nom: "",
    prenom: "",
    date_naissance: "",
    email: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await addUser(form);
      alert("✅ Utilisateur ajouté avec succès et notification envoyée par e-mail");
      setForm({
        username: "",
        password: "",
        role: "employe",
        nom: "",
        prenom: "",
        date_naissance: "",
        email: "",
      });
    } catch (err) {
      alert("❌ Une erreur est survenue lors de l'ajout");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Ajouter un utilisateur</h2>

        <label style={styles.label}>Nom d'utilisateur</label>
        <input
          name="username"
          value={form.username}
          onChange={handleChange}
          style={styles.input}
        />

        <label style={styles.label}>Mot de passe</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          style={styles.input}
        />

        <label style={styles.label}>Rôle</label>
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="employe">Employé</option>
          <option value="responsable">Responsable</option>
        </select>

        <label style={styles.label}>Nom</label>
        <input
          name="nom"
          value={form.nom}
          onChange={handleChange}
          style={styles.input}
        />

        <label style={styles.label}>Prénom</label>
        <input
          name="prenom"
          value={form.prenom}
          onChange={handleChange}
          style={styles.input}
        />

        <label style={styles.label}>Date de naissance</label>
        <input
          type="date"
          name="date_naissance"
          value={form.date_naissance}
          onChange={handleChange}
          style={styles.input}
        />

        <label style={styles.label}>E-mail</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          style={styles.input}
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          style={styles.button}
        >
          {loading ? "⏳ Ajout en cours..." : "Ajouter"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f0f2f5",
    padding: "20px",
  },
  card: {
    width: "400px",
    padding: "30px",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
  },
  label: {
    fontWeight: "500",
    color: "#555",
  },
  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
    outline: "none",
    width: "100%",
  },
  button: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#4CAF50",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.3s",
  },
};

export default AddUser;
