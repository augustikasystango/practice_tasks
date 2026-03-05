import { api } from "@/lib/axios"

export const loginAdmin = async({username, password, org_name}: {username: string, password: string, org_name: string})=>{
    try{
      const res =  await api.post('/admin/login',{username, password, org_name});
      console.log(res?.data,"---login response for admin ");
    
      return res?.data;

    }catch(err){
      console.error("Error logging in:", err);
     
    }
}