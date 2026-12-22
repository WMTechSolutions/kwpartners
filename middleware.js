import { NextResponse } from 'next/server'
import { clerkMiddleware } from '@clerk/nextjs/server'

// Clerk only runs on member routes, so the public site works even before keys are configured.
// Approval/role checks live in lib/auth.js (requireApproved / requireStaff).
const clerk = clerkMiddleware()

export default function middleware(req, event) {
  if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || !process.env.CLERK_SECRET_KEY) {
    return NextResponse.next()
  }
  return clerk(req, event)
}

export const config = {
  matcher: ['/portal(.*)', '/admin(.*)', '/rooms(.*)', '/api/tools(.*)', '/pending-approval', '/sign-in(.*)', '/sign-up(.*)'],
}
