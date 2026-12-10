import apiClient from "./client";

export const verifyUser = () => apiClient.get("/auth/verify");

export const demoLogin = () => apiClient.post("/auth/demo", {});

export const logoutUser = () => apiClient.post("/auth/logout", {});
