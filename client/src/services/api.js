import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5001/api",
  withCredentials: true, 
  headers: {
    "Content-Type": "application/json",
  },
});


export const authAPI = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
  logout: () => api.post("/auth/logout"), 
  me: () => api.get("/auth/me"),
};

/* PLANS */
export const plansAPI = {
  getAll: () => api.get("/plans"),
  subscribe: (planId) =>
    api.post(`/subscriptions/subscribe/${planId}`),
};

/* SUBSCRIPTIONS */
export const subscriptionAPI = {
  getMy: () => api.get("/subscriptions/my-subscription"),

};

export const adminAPI = {
  getUserStatus: () => api.get("/admin/users/status"),
  getAllSubscriptions: () => api.get("/admin/subscriptions"),
};

export default api;
