// export default function Login() {
//     return (
//         <div>
//             <h1>Login Page</h1>
//         </div>
//     );
// }
"use client";
import { useRouter } from "next/navigation";
export default function Login() {
    const router = useRouter();

    async function handleLogin() {
        const response = await fetch("/api/login", {
            method: "POST"
        });

        const data = await response.json();
if (response.ok) {
    router.push("/dashboard");}
    else {
        alert(data.message);
    }
    }
    return (
        <div>
            <h1>Login Page</h1>

            <button onClick={handleLogin}>
                Login
            </button>
        </div>
    );
}