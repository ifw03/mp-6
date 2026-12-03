import Button from "@mui/material/Button";

// link to the auth js sign out page, goes home after logout
export default function SignOutButton() {
    return (
        <Button variant="outlined" href="/api/auth/signout?callbackUrl=/" sx={{mt: 2}}>
            Sign out
        </Button>
    );
}
