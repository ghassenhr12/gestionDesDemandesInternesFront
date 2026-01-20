import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, NavLink } from "react-router-dom";
import Login from "./Login";
import AddDemande from "./AddDemande";
import AdminDemandes from "./AdminDemandes";
import ListDemandes from "./ListDemandes";
import AddUser from "./AddUser";
import Logoo from "./assets/logoo.png";
import notificationsIcon from "./assets/notifications.png";
import { getNotifications } from "./ApiService";

function App() {
  const [user, setUser] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [showNotif, setShowNotif] = useState(false);

  useEffect(() => {
    const savedUser = sessionStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  useEffect(() => {
    if (user && user.role?.toLowerCase().trim() === "employe") {
      getNotifications(user.id)
        .then((res) => setNotifications(res.data))
        .catch((err) => console.error(err));
    }
  }, [user]);

  return (
    <Router>
      <AppRoutes user={user} setUser={setUser} notifications={notifications} showNotif={showNotif} setShowNotif={setShowNotif} />
    </Router>
  );
}

function AppRoutes({ user, setUser, notifications, showNotif, setShowNotif }) {
  const handleLogout = () => {
    setUser(null);
    sessionStorage.removeItem("user");
  };

  const Layout = ({ children }) => (
    <div style={styles.page}>
      <div style={styles.header}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <img src={Logoo} alt="Logo" style={styles.logo} />
          <h2 style={{ margin: 0, color: "#000" }}>Demandes Internes</h2>
        </div>

        <div style={{ display: "flex", gap: "10px", position: "relative" }}>
          {user && user.role?.toLowerCase().trim() === "employe" && (
            <>
              <img
                src={notificationsIcon}
                alt="Notifications"
                style={styles.notifIcon}
                onClick={() => setShowNotif(!showNotif)}
              />

              {showNotif && (
                <div style={styles.notifBox}>
                  {notifications.length === 0 && <p>Aucune notification</p>}
                  {notifications.map((n) => (
                    <div key={n.id} style={styles.notifItem}>
                      {n.type === "acceptée" && <span>✔ Demande "{n.demande_type}" acceptée</span>}
                      {n.type === "refusée" && <span>❌ Demande "{n.demande_type}" refusée{n.commentaire && ` : ${n.commentaire}`}</span>}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {user && user.role?.toLowerCase().trim() === "responsable" && (
            <NavLink to="/add-user" style={({ isActive }) => ({ ...styles.addUserLink, backgroundColor: isActive ? "#16a34a" : "#4ade80" })}>
              Ajouter utilisateur
            </NavLink>
          )}

          <button style={styles.logoutButton} onClick={handleLogout}>
            Déconnexion
          </button>
        </div>
      </div>

      <div style={styles.content}>{children}</div>
    </div>
  );

  return (
    <Routes>
      <Route path="/login" element={!user ? <Login setUser={setUser} /> : user.role?.toLowerCase().trim() === "employe" ? <Navigate to="/demande" replace /> : <Navigate to="/admin-demandes" replace />} />
      <Route path="/demande" element={user && user.role?.toLowerCase().trim() === "employe" ? <Layout><AddDemande user={user} /></Layout> : <Navigate to="/login" replace />} />
      <Route path="/list-demande" element={user && user.role?.toLowerCase().trim() === "employe" ? <Layout><ListDemandes user={user} /></Layout> : <Navigate to="/login" replace />} />
      <Route path="/admin-demandes" element={user && user.role?.toLowerCase().trim() === "responsable" ? <Layout><AdminDemandes /></Layout> : <Navigate to="/login" replace />} />
      <Route path="/add-user" element={user && user.role?.toLowerCase().trim() === "responsable" ? <Layout><AddUser /></Layout> : <Navigate to="/login" replace />} />
      <Route path="*" element={<Login setUser={setUser} />} />
    </Routes>
  );
}

const styles = {
  page: { minHeight: "100vh", width: "100%", margin: 0, padding: 0, background: "#f3f4f6", fontFamily: "Segoe UI, sans-serif", display: "flex", flexDirection: "column", alignItems: "center" },
  header: { width: "100%", padding: "20px 30px", backgroundColor: "#fff", color: "#000", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 5px 15px rgba(0,0,0,0.2)" },
  logo: { width: "24px", height: "24px" },
  logoutButton: { padding: "8px 16px", fontSize: "14px", borderRadius: "5px", border: "none", cursor: "pointer", backgroundColor: "#ff4d4d", color: "#fff", fontWeight: "600" },
  addUserLink: { padding: "8px 16px", fontSize: "14px", borderRadius: "5px", color: "#000", fontWeight: "600", textDecoration: "none", transition: "all 0.2s ease" },
  content: { flex: 1, width: "100%", padding: "20px", display: "flex", justifyContent: "center", alignItems: "flex-start" },
  notifIcon: { width: "24px", height: "24px", cursor: "pointer" },
  notifBox: { position: "absolute", top: "45px", right: "0", width: "300px", background: "#fff", borderRadius: "10px", padding: "10px", boxShadow: "0 10px 30px rgba(0,0,0,0.2)", zIndex: 1000 },
  notifItem: { padding: "8px", borderBottom: "1px solid #ddd", fontSize: "14px" },
};

export default App;