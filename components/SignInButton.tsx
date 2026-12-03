import Button from "@mui/material/Button";

// link to the auth js sign in page, goes to the profile page after login
export default function SignInButton() {
    return (
        <Button variant="contained" href="/api/auth/signin?callbackUrl=/profile" sx={{mt: 2}}>
            fine, sign in w github
        </Button>
    );
}
