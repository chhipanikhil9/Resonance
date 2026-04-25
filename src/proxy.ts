import { auth, clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

const isPublicRoute = createRouteMatcher([
    '/sign-in(.*)',
    '/sign-up(.*)',
]);

const isOrgSelectionRoute = createRouteMatcher(['/org-selection(.*)']);

export default clerkMiddleware(async (auth, req) => {
    const { userId, orgId } = await auth();

    // allow public route - signin and signup to all
    if (isPublicRoute(req)) {
        return NextResponse.next();
    }

    // Protect non-public route only logged-in users can access
    if (!userId) {
        await auth.protect();
    }

    // allow org selection page
    if (isOrgSelectionRoute(req)) {
        return NextResponse.next();
    }

    // for all protected routes, org must be selected
    if (userId && !orgId) {
        return NextResponse.redirect(new URL('/org-selection', req.url));
    }

    return NextResponse.next();
});

export const config = {
    matcher: [
        // Skip Next.js internals and all static files, unless found in search params
        '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
        // Always run for API routes
        '/(api|trpc)(.*)',
    ],
};