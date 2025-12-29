import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api/videos',
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache',
  },
});

// INIT DB (POST)
export const initDatabase = async () => {
  const res = await api.post('/init');
  return res.data;
};

// GET VIDEOS
export const getVideos = async () => {
  const res = await api.get('/', {
    params: { t: Date.now() }, // 🔥 cache buster
  });
  return res.data;
};

// LIKE
export const likeVideo = async (id, data) => {
  const res = await api.post(`/${id}/like`, data);
  return res.data;
};

// SHARE
export const shareVideo = async (id) => {
  const res = await api.post(`/${id}/share`);
  return res.data;
};

// COMMENT
export const addComment = async (id, data) => {
  const res = await api.post(`/${id}/comment`, data);
  return res.data;
};

export default api;