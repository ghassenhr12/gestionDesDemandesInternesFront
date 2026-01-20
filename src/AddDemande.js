import { useState } from "react";
import ListDemandes from "./ListDemandes";
import { getDemandesByUser, addDemande } from "./ApiService";

function AddDemandePage({ user }) {
  const [type, setType] = useState("");
  const [detail, setDetail] = useState("");
  const [dateDebut, setDateDebut] = useState("");
  const [dateFin, setDateFin] = useState("");
  const [message, setMessage] = useState("");
  const [page, setPage] = useState("nouvelle");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!type) return;
    if (type === "Demande de congé" && (!dateDebut || !dateFin)) return;

    setLoading(true);
    setMessage("");

    try {
      const demandeData = {
        user_id: user.id,
        type,
        detail: detail || "",
        date_envoi: new Date().toISOString(),
      };

      if (type === "Demande de congé") {
        demandeData.date_debut = dateDebut;
        demandeData.date_fin = dateFin;
      }

      await addDemande(demandeData);

      setMessage("✔ Demande envoyée avec succès");
      setType("");
      setDetail("");
      setDateDebut("");
      setDateFin("");

    } catch (err) {
      console.error(err);
      setMessage("❌ Erreur lors de l’envoi");
    } finally {
      setLoading(false);
    }
  };

  const getDetailLabel = () => {
    if (type === "Demande de congé") return "Cause du congé";
    if (type === "Demande de matériel") return "Type de matériel";
    if (type === "Demande d'augmentation salaire") return "Motif";
    return "";
  };

  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <h1>Espace Employé</h1>
        <p style={styles.heroSubtitle}>Gestion moderne de vos demandes</p>
      </div>

      <div style={styles.container}>
        <div style={styles.card}>
          <div style={styles.tabs}>
            <button
              style={{ ...styles.tab, ...(page === "nouvelle" && styles.activeTab) }}
              onClick={() => setPage("nouvelle")}
            >
              Nouvelle demande
            </button>
            <button
              style={{ ...styles.tab, ...(page === "mes" && styles.activeTab) }}
              onClick={() => setPage("mes")}
            >
              Mes demandes
            </button>
          </div>

          {page === "nouvelle" && (
            <form onSubmit={handleSubmit}>
              <label style={styles.label}>Type de demande</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                style={styles.input}
                disabled={loading}
                required
              >
                <option value="">-- Choisir --</option>
                <option value="Demande de congé">Demande de congé</option>
                <option value="Demande de matériel">Demande de matériel</option>
                <option value="Demande d'augmentation salaire">
                  Demande d'augmentation salaire
                </option>
                <option value="Attestation de travail">Attestation de travail</option>
              </select>

              {type === "Demande de congé" && (
                <>
                  <label style={styles.label}>Date de début</label>
                  <input
                    type="date"
                    value={dateDebut}
                    onChange={(e) => setDateDebut(e.target.value)}
                    style={styles.input}
                    required
                    disabled={loading}
                  />

                  <label style={styles.label}>Date de fin</label>
                  <input
                    type="date"
                    value={dateFin}
                    onChange={(e) => setDateFin(e.target.value)}
                    style={styles.input}
                    required
                    disabled={loading}
                  />
                </>
              )}

              {type && type !== "Demande de congé" && type !== "Attestation de travail" && (
                <>
                  <label style={styles.label}>{getDetailLabel()}</label>
                  <textarea
                    value={detail}
                    onChange={(e) => setDetail(e.target.value)}
                    style={styles.textarea}
                    rows={3}
                    required
                    disabled={loading}
                  />
                </>
              )}

              <button type="submit" style={styles.button} disabled={loading}>
                {loading ? "⏳ Envoi..." : "Envoyer la demande"}
              </button>

              {message && <p style={styles.message}>{message}</p>}
            </form>
          )}

          {page === "mes" && <ListDemandes user={user} />}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    width: "100%",
    minHeight: "100%",
    background: "linear-gradient(135deg, #3b82f6, #9333ea, #ec4899)",
    fontFamily: "'Segoe UI', sans-serif",
    paddingBottom: "50px",
  },
  hero: { marginBottom: "20px" },
  heroSubtitle: { fontSize: "16px", color: "#000" },
  container: { width: "100%", padding: "0 30px 30px" },
  card: {
    width: "100%",
    background: "rgba(0,0,0,0.6)",
    borderRadius: "24px",
    padding: "40px",
    backdropFilter: "blur(20px)",
    boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
    color: "#fff",
  },
  tabs: { display: "flex", gap: "15px", marginBottom: "30px" },
  tab: {
    flex: 1,
    padding: "14px",
    borderRadius: "30px",
    background: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.2)",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "600",
  },
  activeTab: { background: "linear-gradient(135deg, #6366f1, #ec4899)", boxShadow: "0 0 20px rgba(236,72,153,0.8)" },
  label: { fontSize: "14px", opacity: 0.8, marginBottom: "6px", display: "block" },
  input: {
    width: "100%",
    padding: "14px",
    borderRadius: "14px",
    border: "none",
    marginBottom: "20px",
    background: "rgba(255,255,255,0.95)",
    fontSize: "15px",
    color: "black",
  },
  textarea: { width: "100%", padding: "14px", borderRadius: "14px", border: "none", marginBottom: "20px", background: "rgba(255,255,255,0.95)", fontSize: "15px", color: "black" },
  button: { width: "100%", padding: "16px", borderRadius: "30px", border: "none", fontSize: "18px", fontWeight: "700", color: "#fff", background: "linear-gradient(135deg, #6366f1, #ec4899)", boxShadow: "0 0 25px rgba(236,72,153,0.8)", cursor: "pointer" },
  message: { marginTop: "20px", textAlign: "center", color: "#22c55e", fontWeight: "600" },
};

export default AddDemandePage;
 