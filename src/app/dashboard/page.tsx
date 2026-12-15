// "use client";
// import { useRouter } from "next/navigation";
// export default function Dashboard() {
//     const router = useRouter();
//     async function handleLogout() {
//         const response = await fetch("/api/login", {
//             method: "DELETE"
//         });


//         if (response.ok) {
//             router.push("/login");
//         }
//     }

//     return (
//         <div>
//             <h1>Welcome to Dashboard</h1>

//             <button onClick={handleLogout}>
//                 Logout
//             </button>
//         </div>
//     );
// }
export default function Dashboard() {
    return (
        <div>
            <h2>Dashboard Home</h2>
            <p>Welcome to your dashboard!</p>
        </div>
    );
}