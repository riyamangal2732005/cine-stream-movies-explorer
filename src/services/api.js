import axios from "axios";

// This is the secure way to read the key
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

const api = axios.create({
  baseURL: BASE_URL,
});

export const getPopularMovies = async (page = 1) => {
  const response = await api.get(`/movie/popular?api_key=${API_KEY}&page=${page}`);
  return response.data;
};

export const searchMovies = async (query) => {
  const response = await api.get(`/search/movie?api_key=${API_KEY}&query=${query}`);
  return response.data;
};