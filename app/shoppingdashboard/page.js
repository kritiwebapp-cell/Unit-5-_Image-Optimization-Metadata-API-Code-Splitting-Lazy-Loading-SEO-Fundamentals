"use client";

import { useRouter } from "next/navigation";

export default function ShoppingDashboard() {

    const router = useRouter();

    return (
        <div>
            <h1>Welcome to Dashboard!</h1>
            <h2>You are successfully logged in.</h2>

            <button onClick={() => {
                document.cookie = "loggedIn=; Max-Age=0; path=/";
                router.push("/login");
            }}>
                Logout
            </button>
        </div>
    );
}


// document.cookie	Accesses browser cookies available to JavaScript.
// loggedIn=	Sets the cookie value to empty.
// Max-Age=0	Immediately expires the cookie.