"use client";

import { useRouter } from "next/navigation";

export default function Login() {

    const router = useRouter();

    function handleLogin() {
        document.cookie = "loggedIn=true; path=/";
        router.push("/shoppingdashboard");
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