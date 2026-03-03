import axios from "axios";

// Add a request interceptor
export const api = axios.create({
    baseURL: `https://jsonplaceholder.typicode.com/`,
    
  });
api.interceptors.request.use(function (config) {
    // Do something before request is sent
    return config;
  }, function (error) {
    // Do something with request error
    return Promise.reject(error);
  },
  { synchronous: true, runWhen: () => /* This function returns true */}
);

// Add a response interceptor
api.interceptors.response.use(function onFulfilled(response) {
    
    return response;
  }, function onRejected(error) {

    return Promise.reject(error);
  });
