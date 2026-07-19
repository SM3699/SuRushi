import axios from "../axios"
import API_URL from "../config/api";

export const signupUser = (user) => {
    return axios.post("/auth/signup", user);
};

export const loginUser = (user) => {
    return axios.post("/auth/login", user);
};

export const verifyUser = () => {
    return axios.get("/auth/verify");
};