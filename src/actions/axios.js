import axios from 'axios';
const BASE_URL = "https://propex-backend.onrender.com";
// const BASE_URL = "http://localhost:9000";

const api = axios.create({
    baseURL: BASE_URL,
});

export default api;