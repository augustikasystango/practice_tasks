import { api } from "@/lib/axios";

export const getUsers = async()=>{
    const res = await api.get('https://jsonplaceholder.typicode.com/users');
  
    console.log(res?.data,"--data");
    return res?.data;
}