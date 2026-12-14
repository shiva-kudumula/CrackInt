import axios from "axios";

const fallback = import.meta.env.DEV ? "http://localhost:5000" : "https://crackint.onrender.com";
export default axios.create({
  baseURL: (import.meta.env.VITE_API_URL || fallback).replace(/\/+$/, ""),
});
