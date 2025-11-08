import * as coreAxios from "axios";
import { persistStorage } from '../config/sessionStorage';
import { toast } from 'react-toastify';

export const axios = coreAxios.default.create({
  baseURL: "192.168.0.105:5000",
  headers:{
    "Content-Type": 'application/json',
  },
});
axios.interceptors.request.use(async request => {
const authToken =  persistStorage.getToken();
if(authToken){
  request.headers.Authorization = `Bearer ${authToken}`;
}
return request;
});
axios.interceptors.response.use(async response => {
  const {method} = response.config;

  if(method !== "get"){
    toast.success("API executed successfully!")
  }
  return response.data;
},
error => {
  toast.error("API failed!");
  return Promise.reject(error);
}

)
