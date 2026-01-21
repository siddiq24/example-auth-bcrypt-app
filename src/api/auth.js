import axios from "axios";

export const api = axios.create({
    baseURL: "http://localhost:9979",
    headers: {
        "Content-Type": "aplication/json",
    }
})

export const registerUser = (data) => api.post("/register", data)
export const loginUser = (data) => api.post("/login", data)

export default api;