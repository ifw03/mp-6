# CS303 OAuth mp6

Simple Next.js app where you sign in with GitHub using Auth.js and shows your name, email and profile

Create `auth.ts` in the project root with GitHub as the provider:

```ts
import NextAuth from "next-auth";
import GitHub from "@auth/core/providers/github";

export const {handlers, auth}=NextAuth(
    {
        providers: [GitHub],
    }
)
```

Add the route handler in `app/api/auth/[...nextauth]/route.ts`:

```ts
import { handlers } from "@/auth";
export const { GET, POST } = handlers;
```

## GitHub

The GitHub provider only asks for `read:user user:email`, so it's read only.
Get the secret key needed also from github. 

## User info

The profile page is rendered on the server on every request and only shows the profile if `auth()` returns a user:

```tsx
export const dynamic = "force-dynamic";

export default async function Profile() {
    const session = await auth();
    // profile card if signed in, sign in card if not
}
```

Sign in and sign out are just links to the Auth.js pages:

```
/api/auth/signin?callbackUrl=/profile
/api/auth/signout?callbackUrl=/
```

