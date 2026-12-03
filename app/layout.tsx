import React from "react";
import type { Metadata } from "next";
import Box from "@mui/material/Box";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";

// page title and description
export const metadata: Metadata = {
    title: "CS303 OAuth App",
    description: "Sign in with GitHub to see your profile info",
};

export default function RootLayout(
    {children,}:
        Readonly<{children: React.ReactNode;}>
) {
    return (
        <html lang="en">
            <body style={{margin: 0}}>
                {/* makes mui styles work with server rendering */}
                <AppRouterCacheProvider>
                    {/* centers everything in the middle of the screen */}
                    <Box
                        sx={{
                            minHeight: "100vh",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center",
                            textAlign: "center",
                            p: 4,
                            boxSizing: "border-box",
                        }}
                    >
                        {children}
                    </Box>
                </AppRouterCacheProvider>
            </body>
        </html>
    );
}
