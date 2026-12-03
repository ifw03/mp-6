import NextAuth from "next-auth";
import GitHub from "@auth/core/providers/github";

// auth js setup with github as the only provider
// github only gets read access to the user profile and email
export const {handlers, auth}=NextAuth(
    {
        providers: [GitHub],
    }
)
