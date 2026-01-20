import { useEffect, useState } from "react";
import { getDemandes, updateDemande, sendNotification } from "./ApiService";

function AdminDemandes() {
  const [demandes, setDemandes] = useState([]);
  const [loadingPage, setLoadingPage] = useState(true); // loader full screen
  const [commentaires, setCommentaires] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingAction, setLoadingAction] = useState(null);
  const demandesPerPage = 5;

  useEffect(() => {
    loadDemandes();
  }, []);

  const loadDemandes = async () => {
    try {
      setLoadingPage(true); // afficher loader
      const res = await getDemandes();
      const formatted = res.data.demandes
        .map(d => ({
          ...d,
          dateDebut: d.date_debut,
          dateFin: d.date_fin
        }))
        .sort((a, b) => new Date(b.date_envoi) - new Date(a.date_envoi));
      setDemandes(formatted);
    } catch (err) {
      console.error("Erreur lors du chargement des demandes :", err);
      alert("Impossible de charger les demandes.");
    } finally {
      setLoadingPage(false); // cacher loader
    }
  };

  const handleUpdate = async (id, statut, actionKey) => {
    try {
      setLoadingAction(actionKey);

      let commentaireToSend = "";
      if (statut === "Refusée") {
        commentaireToSend = commentaires[id] || "";
        if (!commentaireToSend.trim()) {
          alert("Veuillez saisir un commentaire pour un refus.");
          setLoadingAction(null);
          return;
        }
      }

      await updateDemande(id, { statut, commentaire: commentaireToSend });

      const demande = demandes.find(d => d.id === id);
      await sendNotification(demande.user_id, `Votre demande "${demande.type}" a été ${statut.toLowerCase()}` + (statut === "Refusée" ? ` : ${commentaireToSend}` : ""));

      await loadDemandes();
      setCommentaires(prev => ({ ...prev, [id]: "" }));
    } catch (err) {
      console.error("Erreur lors de la mise à jour :", err);
      alert("Erreur lors de la mise à jour.");
    } finally {
      setLoadingAction(null);
    }
  };

  const indexOfLast = currentPage * demandesPerPage;
  const indexOfFirst = indexOfLast - demandesPerPage;
  const currentDemandes = demandes.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(demandes.length / demandesPerPage);

  return (
    <>
      {loadingPage && (
        <div style={{
          position: "fixed",
          top: 0, left: 0,
          width: "100%", height: "100%",
          background: "rgba(0,0,0,0.5)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 9999
        }}>
          <div style={{
            width: "80px",
            height: "80px",
            border: "8px solid #f3f3f3",
            borderTop: "8px solid #6366f1",
            borderRadius: "50%",
            animation: "spin 1s linear infinite"
          }}></div>
          <style>
            {`@keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }`}
          </style>
        </div>
      )}

      <div style={styles.page}>
        <div style={styles.hero}>
          <h1 style={styles.heroTitle}>Espace Admin</h1>
          <p style={styles.heroSubtitle}>Validation et gestion des demandes</p>
        </div>

        <div style={styles.centerWrapper}>
          {currentDemandes.length === 0 ? (
            <p style={styles.empty}>Aucune demande</p>
          ) : (
            currentDemandes.map((d) => (
              <div key={d.id} style={styles.item}>
                <p><strong>Employé :</strong> {d.username}</p>
                <p><strong>Type :</strong> {d.type}</p>

                {d.type.toLowerCase().includes("congé") && (
                  <>
                    <p><strong>Date début :</strong> {d.dateDebut}</p>
                    <p><strong>Date fin :</strong> {d.dateFin}</p>
                  </>
                )}

                {d.type.toLowerCase().includes("matériel") && (
                  <p><strong>Détail :</strong> {d.detail}</p>
                )}

                <p>
                  <strong>Statut :</strong>{" "}
                  <span style={{
                    color: d.statut === "Acceptée" ? "#22c55e" : d.statut === "Refusée" ? "#ef4444" : "#f59e0b",
                    fontWeight: "700",
                  }}>{d.statut}</span>
                </p>

                {d.statut === "En attente" && (
                  <textarea
                    placeholder="Commentaire (obligatoire si refus)"
                    value={commentaires[d.id] || ""}
                    onChange={(e) =>
                      setCommentaires({ ...commentaires, [d.id]: e.target.value })
                    }
                    style={styles.textarea}
                  />
                )}

                <div style={styles.actions}>
                  {d.statut === "En attente" && (
                    <button
                      style={{ ...styles.button, background: "#22c55e" }}
                      onClick={() => handleUpdate(d.id, "Acceptée", `accept-${d.id}`)}
                      disabled={loadingAction === `accept-${d.id}`}
                    >
                      {loadingAction === `accept-${d.id}` ? "..." : "✔ Accepter"}
                    </button>
                  )}

                  {d.statut === "En attente" && (
                    <button
                      style={{ ...styles.button, background: "#ef4444" }}
                      onClick={() => handleUpdate(d.id, "Refusée", `refuse-${d.id}`)}
                      disabled={loadingAction === `refuse-${d.id}`}
                    >
                      {loadingAction === `refuse-${d.id}` ? "..." : "✖ Refuser"}
                    </button>
                  )}
                </div>
              </div>
            ))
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

              <span style={styles.pageInfo}>{currentPage} / {totalPages}</span>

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
      </div>
    </>
  );
}

const styles = {
  page: { minHeight: "100vh", width: "100%", background: "linear-gradient(135deg, #3b82f6, #9333ea, #ec4899)", padding: "20px", boxSizing: "border-box", overflowY: "auto" },
  hero: { textAlign: "center", color: "#fff", marginBottom: "20px" },
  heroTitle: { fontSize: "36px", fontWeight: "800" },
  heroSubtitle: { opacity: 0.85 },
  centerWrapper: { display: "flex", flexDirection: "column", width: "100%", gap: "20px" },
  item: { width: "85%", margin: "0 auto", padding: "15px", borderRadius: "10px", background: "rgba(0,0,0,0.45)", color: "#fff" },
  textarea: { width: "100%", padding: "10px", borderRadius: "10px", border: "none", marginTop: "10px", marginBottom: "10px", color: "black" },
  actions: { display: "flex", gap: "10px" },
  button: { flex: 1, padding: "10px", borderRadius: "24px", border: "none", color: "#fff", fontWeight: "700", cursor: "pointer" },
  empty: { textAlign: "center", color: "#fff", fontWeight: "600" },
  pagination: { marginTop: "20px", display: "flex", justifyContent: "center", alignItems: "center", gap: "15px" },
  pageButton: { padding: "8px 14px", borderRadius: "16px", border: "none", background: "linear-gradient(135deg, #6366f1, #ec4899)", color: "#fff", fontWeight: "600", cursor: "pointer" },
};

export default AdminDemandes;
