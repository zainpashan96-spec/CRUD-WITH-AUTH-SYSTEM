// import axios from "axios";

// let isRefreshing = false;

// axios.interceptors.response.use(
//   (response) => response,

//   async (error) => {
//     const originalRequest = error.config;

//     if (error.response.status === 401 && !originalRequest._retry) {
//       originalRequest._retry = true;

//       if (isRefreshing) {
//         return Promise.reject(error);
//       }

//       isRefreshing = true;

//       try {
//         const res = await axios.post(
//           "http://localhost:8000/api/auth/refresh-token",
//           {},
//           { withCredentials: true },
//         );

//         const newToken = res.data.token;

//         localStorage.setItem("accessToken", newToken);

//         isRefreshing = false;

//         originalRequest.headers.Authorization = `Bearer ${newToken}`;
//         return axios(originalRequest);
//       } catch (err) {
//         isRefreshing = false;

//         localStorage.removeItem("accessToken");
//         return Promise.reject(err);
//       }
//     }

//     return Promise.reject(error);
//   },
// );
