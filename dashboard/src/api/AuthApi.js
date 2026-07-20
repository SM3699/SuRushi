import axios from "axios";
import API_URL from "../config/api";

const API = axios.create({
    baseURL: `${API_URL}/api`,
    withCredentials: true,
});

export const verifyUser = () => {
    return API.get("/auth/verify");
};