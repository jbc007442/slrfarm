import { NextResponse } from 'next/server'
import fs from 'fs';
import path from 'path';

// This function handles the proxy/middleware logic
export async function proxy(request) {
    const isMaintenancePage = request.nextUrl.pathname.startsWith('/maintenance');
    const statusPath = path.join(process.cwd(), 'public', 'maintenance_status.json');
    const data = fs.readFileSync(statusPath, 'utf8');
    const status = JSON.parse(data);
    if (!isMaintenancePage) {
        if (status.maintenanceMode) {
            return NextResponse.redirect(new URL('/maintenance', request.url));
        }
        if (request.nextUrl.pathname === '/') {
            return NextResponse.next()
        }
        if (!request.cookies?.get('infivdfweauthck')?.value) {
            return NextResponse.redirect(new URL('/', request.url))
        }
    } else {
        if (!status.maintenanceMode) {
            return NextResponse.redirect(new URL('/', request.url));
        }
    }
    return NextResponse.next()

}

export const config = {
    matcher: [
        '/',
        '/maintenance',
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
