# Authentication

All authentication is handled exclusively by **Clerk**. Do not implement any custom auth logic, session handling, or alternative auth methods.

---

## Rules

- **Clerk only.** Never use NextAuth, custom JWT handling, or any other auth system.
- **Server-side protection:** Use `await auth()` from `@clerk/nextjs/server` in Server Components and Server Actions. Always assert `userId` is non-null before accessing protected data.
- **Never expose secrets:** `CLERK_SECRET_KEY` must never reach the client bundle.

---

## Route Behaviour

| Route | Behaviour |
|---|---|
| `/dashboard` | Protected. Redirect unauthenticated users to sign-in. |
| `/` (homepage) | If the user is already signed in, redirect them to `/dashboard`. |

Enforce `/dashboard` protection via Clerk middleware (`clerkMiddleware` in `proxy.ts`). Always redirect unauthenticated users to `/` using `NextResponse.redirect` — do **not** use `auth.protect()`, as it redirects to Clerk's hosted sign-in page which violates the modal-only sign-in rule.

---

## Sign In / Sign Up UI

- Sign-in and sign-up flows must **always launch as a modal** — never navigate to a dedicated `/sign-in` or `/sign-up` page.
- Use Clerk's `<SignInButton mode="modal">` and `<SignUpButton mode="modal">` components.
- Do **not** render `<SignIn />` or `<SignUp />` as full-page components.

```tsx
import { SignInButton, SignUpButton } from '@clerk/nextjs';

<SignInButton mode="modal">
  <button>Sign in</button>
</SignInButton>

<SignUpButton mode="modal">
  <button>Sign up</button>
</SignUpButton>
```

---

## Middleware

Define route protection in `proxy.ts` at the project root using `clerkMiddleware`. Redirect unauthenticated users to `/` so they can sign in via the modal:

```ts
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

const isProtected = createRouteMatcher(['/dashboard(.*)']);

export default clerkMiddleware(async (auth, req) => {
  if (isProtected(req)) {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.redirect(new URL('/', req.url));
    }
  }
});
```

---

## Accessing the Current User

- **Server Components / Actions:** `const { userId } = await auth()` from `@clerk/nextjs/server`.
- **Client Components:** `useAuth()` or `useUser()` from `@clerk/nextjs`.
- Always scope database queries to the authenticated `userId`.
