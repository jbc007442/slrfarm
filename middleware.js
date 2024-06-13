import { NextResponse } from 'next/server'
 
// This function can be marked `async` if using `await` inside
export function middleware(request) {
   if(request.cookies?.get('infivdfweauthck')?.value && request?.nextUrl?.pathname.includes('/auth')){
    return NextResponse.redirect(new URL('/profile', request.url))
   }else if(!request.cookies?.get('infivdfweauthck')?.value && !request?.nextUrl?.pathname.includes('/auth')){
    return NextResponse.redirect(new URL('/auth/login', request.url))
   }
}
 
// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    '/auth/:path*',
    '/swap',
    '/profile',
    '/transaction-history',
    '/farming',
    '/liquidity',
    '/deposit-history',
    '/downline',
    '/farm-activation-history',
    '/harvest-history',
    '/kyc',
    '/referral',
    '/security',
    '/trade-history',
    '/wallet',
    '/withdraw-history'
  ],
}