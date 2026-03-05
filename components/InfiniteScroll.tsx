'use client'

import { getUsers } from "@/api/getUsers"
import { User } from "@/types/types"
import { useQuery } from "@tanstack/react-query"
import { useState } from "react"


const InfiniteScroll = () => {

  const [selectedUser, setSelectedUser] = useState<string | null>(null);

  const {data,isPending , error}= useQuery({
    queryKey:['users'],
    queryFn: getUsers,
    enabled: true,
    refetchOnWindowFocus: false,
  })
  if(isPending) return <p>Loading...</p>
  if(error) return <p>Error fetching users</p>
  console.log(data, "data in infinite scroll")

  return (
    <>
     <select
      id="users"
      value={selectedUser ?? ""}
      onChange={(e)=>setSelectedUser(e.target.value)}
      disabled={isPending}
      >
      <option value="">Select a user</option>
      {data?.map((user: User) => (
        <option key={user.id} value={user.id}>
          {user.name}
        </option>
      ))}
     </select>
  
    
    </>
  )
}

export default InfiniteScroll
