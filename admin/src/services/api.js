// admin/src/services/api.js
import axios from "axios";

// Replace with your backend server URL
export const api = axios.create({
  baseURL: "http://localhost:5000/api", // your backend API root
});