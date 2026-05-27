// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:8084/api",
// });

// export default API;



// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:8084/api",
// });

// // ADD TOKEN AUTOMATICALLY

// API.interceptors.request.use((req) => {
//   const token = localStorage.getItem("token");

//   if (token) {
//     req.headers.Authorization = `Bearer ${token}`;
//   }

//   return req;
// });

// export default API;

import axios from "axios";

const API = axios.create({
  baseURL: "https://parking-backend-8wm5.onrender.com/api",
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

export default API;
