import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:8080/api",
    withCredentials: true,
});

export const verifyUser = () => {
    return API.get("/auth/verify");
};