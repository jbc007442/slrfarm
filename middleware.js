import { NextResponse } from 'next/server'
 
// This function can be marked `async` if using `await` inside
export function middleware(request) {
   console.log('ck',request?.nextUrl?.pathname)
   if(request.cookies?.get('infivdfweauthck')?.value && request?.nextUrl?.pathname.includes('/auth')){
    return NextResponse.redirect(new URL('/dashboard', request.url))
   }else if(!request.cookies?.get('infivdfweauthck')?.value && !request?.nextUrl?.pathname.includes('/auth')){
    return NextResponse.redirect(new URL('/auth/signin', request.url))
   }
}
 
// See "Matching Paths" below to learn more
export const config = {
  matcher: ['/auth/:path*','/dashboard','/swap','/profile','/transaction-history','/farming'],
}