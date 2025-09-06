// import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'

// const isPublicRoute = createRouteMatcher(['/sign-in(.*)', '/sign-up(.*)'])


// // export default clerkMiddleware(async (auth, req) => {
// //     if (!isPublicRoute(req)) {
// //         await auth.protect()
// //     }
// // })

// export default clerkMiddleware({
//   publicRoutes: ["/api/:path*"],   // ✅ ada slash sebelum :path*
// });


// export const config = {
//     matcher: [
//         // Skip Next.js internals and all static files, unless found in search params
//         '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
//         // Always run for API routes
//         '/(api|trpc)(.*)',
//         "/((?!_next|.*\\..*).*)"
//     ],
// }

// middleware.ts
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// daftar route publik (tidak perlu login)
const isPublicRoute = createRouteMatcher([
    "/",                 // contoh
    "/sign-in(.*)",
    "/sign-up(.*)",
    "/api/:path*",       // semua endpoint API publik
]);

export default clerkMiddleware((auth, req) => {
    if (isPublicRoute(req)) return;
});

// Matcher default Next.js + jalankan juga di /api
export const config = {
    matcher: [
        // skip _next & file statis
        "/((?!.+\\.[\\w]+$|_next).*)",
        "/",
        "/(api|trpc)(.*)",
    ],
};
