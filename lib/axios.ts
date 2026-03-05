import axios from "axios";

export const api = axios.create({
    baseURL : process.env.NEXT_PUBLIC_API_BASE_URL ,
    
  });
api.interceptors.request.use(function (config) {
 
    if(config.headers){
        const token = localStorage.getItem('token');
        if(token){
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
  }, function (error) {
   
    return Promise.reject(error);
  },
  
);

api.interceptors.response.use(function onFulfilled(response) {
    
    return response;
  }, function onRejected(error) {

    return Promise.reject(error);
  });
