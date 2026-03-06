// "use client";

// import { getUsers } from "@/api/getUsers";
// import { User } from "@/types/types";
// import { useInfiniteQuery } from "@tanstack/react-query";
// import { useCallback, useRef, useState } from "react";
// import { FixedSizeList as List } from "react-window";

// const InfiniteScroll = () => {
//   const [selectedUser, setSelectedUser] = useState<string | null>(null);
//   const [open, setOpen] = useState(false);

//   const {
//     data,
//     isPending,
//     fetchNextPage,
//     isFetchingNextPage,
//     hasNextPage,
//     error,
//   } = useInfiniteQuery({
//     queryKey: ["users"],
//     queryFn: getUsers,
//     initialPageParam: 1,
//     getNextPageParam: (lastPage) =>
//       lastPage.hasNext ? lastPage.currentPage + 1 : undefined,
//     refetchOnWindowFocus: false,
//   });

//   const users = data?.pages.flatMap((page) => page.data) ?? [];

//   const observerRef = useRef<IntersectionObserver | null>(null);
//   const containerRef = useRef<HTMLDivElement | null>(null);

//   const lastUserRef = useCallback(
//     (node: HTMLDivElement | null) => {
//       if (isFetchingNextPage) return;

//       if (observerRef.current) {
//         observerRef.current.disconnect();
//       }

//       observerRef.current = new IntersectionObserver(
//         (entries) => {
//           if (entries[0].isIntersecting && hasNextPage) {
//             fetchNextPage();
//           }
//         },
//         {
//           root: containerRef.current,
//           rootMargin: "100px",
//         },
//       );

//       if (node) {
//         observerRef.current.observe(node);
//       }
//     },
//     [isFetchingNextPage, hasNextPage, fetchNextPage],
//   );

//   if (isPending) return <p>Loading...</p>;
//   if (error) return <p>Error fetching users</p>;

//   const Row = ({ index,style }) => {
//     const user = users[index];
//     if (index === users.length - 1) {
//       return (
//         <div
//           ref={lastUserRef}
//           key={user.id}
//           style={{ padding: "8px", cursor: "pointer" }}
//           onClick={() => {
//             setSelectedUser(user.name);
//             setOpen(false);
//           }}
//         >
//           {user.name}
//         </div>
//       );
//     } else {
//       return (
//         <div
//           key={user.id}
//           style={{ padding: "8px", cursor: "pointer" }}
//           onClick={() => {
//             setSelectedUser(user.name);
//             setOpen(false);
//           }}
//         >
//           {user.name}
//         </div>
//       );
//     }
//   };

//   return (
//     <div style={{ width: 250 }}>
//       <button onClick={() => setOpen((prev) => !prev)}>
//         {selectedUser ?? "Select User"}
//       </button>

//       {open && (
//         <div
//           ref={containerRef}
//           style={{
//             maxHeight: "200px",
//             overflowY: "auto",
//             border: "1px solid #ccc",
//             marginTop: "4px",
//           }}
//         >
//           <List
//             height={200}
//             itemCount={users.length}
//             itemSize={40}
//             width="100%"
//           >
//             {Row}
//           </List>

//           {isFetchingNextPage && (
//             <div style={{ padding: "8px" }}>Loading more...</div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default InfiniteScroll;
