import axios from "../axios";

export const signupUser = (user) => {
  return axios.post("/auth/signup", user);
};

export const loginUser = (user) => {
  return axios.post("/auth/login", user);
};

export const demoLoginUser = () => {
  return axios.post("/auth/demo", {});
};

export const verifyUser = () => {
  return axios.get("/auth/verify");
};
