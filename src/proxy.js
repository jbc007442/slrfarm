import { NextResponse } from 'next/server'

// This function can be marked `async` if using `await` inside
export function proxy(request) {
    if (!request.cookies?.get('infivdfweauthck')?.value) {
        return NextResponse.redirect(new URL('/', request.url))
    }
}


export const config = {
    matcher: [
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