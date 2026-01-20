import axios from "axios";

const API = "http://127.0.0.1:5000";

const api = axios.create({
  baseURL: API,
  headers: { "Content-Type": "application/json" },
  timeout: 15000, // زيادة الوقت لتجنب timeout مع إرسال الإيميل
});

/* =========================
   AUTH
========================= */

// Login
export const login = async (data) => {
  try {
    const res = await api.post("/login", data);
    return res;
  } catch (error) {
    console.error("Erreur login:", error.response?.data || error);
    throw error;
  }
};

// Ajouter un utilisateur
export const addUser = async (data) => {
  try {
    const res = await api.post("/add_user", data);
    return res;
  } catch (error) {
    console.error("Erreur addUser:", error.response?.data || error);
    throw error;
  }
};

/* =========================
   DEMANDES
========================= */

// Ajouter une demande
export const addDemande = async (data) => {
  try {
    const res = await api.post("/demande", data);
    return res;
  } catch (error) {
    console.error("Erreur addDemande:", error.response?.data || error);
    throw error;
  }
};

// Obtenir les demandes d’un utilisateur
export const getDemandesByUser = async (userId) => {
  try {
    const res = await api.get(`/demandes/${userId}`);
    return res;
  } catch (error) {
    console.error("Erreur getDemandesByUser:", error.response?.data || error);
    throw error;
  }
};

// Obtenir toutes les demandes (Responsable)
export const getDemandes = async () => {
  try {
    const res = await api.get("/demandes");
    return res;
  } catch (error) {
    console.error("Erreur getDemandes:", error.response?.data || error);
    throw error;
  }
};

// Mettre à jour une demande (accepté / refusé + commentaire)
export const updateDemande = async (id, data) => {
  try {
    const res = await api.put(`/demande/${id}`, data);
    return res;
  } catch (error) {
    console.error("Erreur updateDemande:", error.response?.data || error);
    throw error;
  }
};

/* =========================
   NOTIFICATIONS
========================= */

// Obtenir les notifications d’un utilisateur
export const getNotifications = async (userId) => {
  if (!userId) throw new Error("userId manquant");
  const res = await api.get(`/notifications/${userId}`);
  return res;
};

// 🔹 Envoyer une notification à un utilisateur
export const sendNotification = async (userId, message) => {
  try {
    const res = await api.post("/notifications", { user_id: userId, message });
    return res;
  } catch (error) {
    console.error("Erreur sendNotification:", error.response?.data || error);
    throw error;
  }
};
