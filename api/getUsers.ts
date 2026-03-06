import { api } from "@/lib/axios";
export const getUsers = async ({pageParam=1}) => {
  const limit = 10;
  const offset = (pageParam -1 )*limit;

  try {
    const res = await api.get(`/admin/users/list`,{
      params:{
        limit,
        offset
      }
    });
    console.log(res?.data, "--data");
    return res?.data;
  } catch (err) {
    console.error("Error fetching users:", err);
    throw err;
  }
};
