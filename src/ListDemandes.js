import { useEffect, useState } from "react";
import { getDemandesByUser } from "./ApiService";

function ListDemandes({ user }) {
  const [demandes, setDemandes] = useState([]);
  const [typeFilter, setTypeFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true); // ✅ LOADER
  const demandesPerPage = 5;

  useEffect(() => {
    setLoading(true);
    getDemandesByUser(user.id)
      .then((res) => setDemandes(res.data.demandes))
      .catch((err) => console.error("Erreur API:", err))
      .finally(() => setLoading(false)); // ✅ FIN LOADER
  }, [user.id]);

  const filteredDemandes = typeFilter
    ? demandes.filter((d) => d.type === typeFilter)
    : demandes;

  const indexOfLast = currentPage * demandesPerPage;
  const indexOfFirst = indexOfLast - demandesPerPage;
  const currentDemandes = filteredDemandes.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredDemandes.length / demandesPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [typeFilter]);

  const formatDate = (dateStr) =>
    (!dateStr ? "-" : new Date(dateStr).toLocaleDateString());

  /* =====================
     LOADER PLEIN ÉCRAN
  ====================== */
  if (loading) {
    return (
      <div style={styles.loaderWrapper}>
        <div style={styles.spinner}></div>
        <p style={styles.loadingText}>Chargement des demandes...</p>
      </div>
    );
  }

  return (
    <div style={styles.wrapper}>
      <h2 style={styles.title}>Mes demandes</h2>

      <select
        value={typeFilter}
        onChange={(e) => setTypeFilter(e.target.value)}
        style={styles.select}
      >
        <option value="">-- Tous les types --</option>
        <option value="Demande de congé">Demande de congé</option>
        <option value="Demande de matériel">Demande de matériel</option>
        <option value="Demande d'augmentation salaire">
          Demande d'augmentation salaire
        </option>
        <option value="Attestation de travail">Attestation de travail</option>
      </select>

      {currentDemandes.length === 0 ? (
        <p style={styles.empty}>Aucune demande trouvée</p>
      ) : (
        <ul style={styles.list}>
          {currentDemandes.map((d) => (
            <li key={d.id} style={styles.item}>
              <p><strong>Type :</strong> {d.type}</p>
              <p><strong>Statut :</strong> {d.statut}</p>
              {d.commentaire && (
                <p><strong>Commentaire :</strong> {d.commentaire}</p>
              )}

              {d.type === "Demande de congé" && (
                <>
                  <p><strong>Date début :</strong> {formatDate(d.date_debut)}</p>
                  <p><strong>Date fin :</strong> {formatDate(d.date_fin)}</p>
                </>
              )}
            </li>
          ))}
        </ul>
      )}

      {totalPages > 1 && (
        <div style={styles.pagination}>
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            style={styles.pageButton}
          >
            ← Précédent
          </button>
          <span style={styles.pageInfo}>
            {currentPage} / {totalPages}
          </span>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
            style={styles.pageButton}
          >
            Suivant →
          </button>
        </div>
      )}
    </div>
  );
}

/* =====================
   STYLES
====================== */
const styles = {
  wrapper: {
    color: "#fff",
    fontFamily: "'Segoe UI', sans-serif",
  },

  /* 🔹 LOADER */
  loaderWrapper: {
    position: "fixed",
    inset: 0,
    background: "linear-gradient(135deg, #3b82f6, #9333ea)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 9999,
    color: "#fff",
  },
  spinner: {
    width: "70px",
    height: "70px",
    border: "6px solid rgba(255,255,255,0.3)",
    borderTop: "6px solid #fff",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },
  loadingText: {
    marginTop: "18px",
    fontSize: "18px",
    fontWeight: "600",
  },

  title: {
    fontSize: "28px",
    fontWeight: "800",
    marginBottom: "25px",
    textAlign: "center",
  },
  select: {
    width: "100%",
    padding: "14px",
    borderRadius: "14px",
    border: "none",
    marginBottom: "25px",
    background: "#fff",
    color: "#000",
  },
  list: { listStyle: "none", padding: 0, margin: 0 },
  item: {
    marginBottom: "18px",
    padding: "20px",
    borderRadius: "18px",
    background: "rgba(0,0,0,0.45)",
  },
  empty: { textAlign: "center", opacity: 0.8 },
  pagination: {
    display: "flex",
    justifyContent: "center",
    gap: "12px",
    marginTop: "20px",
  },
  pageButton: {
    padding: "8px 12px",
    borderRadius: "12px",
    border: "none",
    background: "#6366f1",
    color: "#fff",
    cursor: "pointer",
  },
  pageInfo: { fontWeight: "600" },
};

export default ListDemandes;
