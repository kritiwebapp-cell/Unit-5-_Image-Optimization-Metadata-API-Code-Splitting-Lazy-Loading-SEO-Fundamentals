import { NextResponse } from "next/server";

export function proxy(request) {

    const loggedIn = request.cookies.get("loggedIn")?.value;

    if (!loggedIn) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/shoppingdashboard/:path*"],
};


//config	User-defined constant name, recognised by Next.js
//matcher:specifies routes where the proxy should run
// :path – A placeholder for additional URL path segments.
// * – Zero or more segments.


//?. optional chaining:If an object or property does not exist,
//  Optional Chaining prevents an error and returns undefined instead.