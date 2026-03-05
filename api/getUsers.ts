import { api } from "@/lib/axios";
export const getUsers = async () => {
  try {
    const res = await api.get(`/admin/users/list`);
    console.log(res?.data, "--data");
    return res?.data;
  } catch (err) {
    console.error("Error fetching users:", err);
    throw err;
  }
};
