import Typography from "@mui/material/Typography";
import SignInButton from "@/components/SignInButton";

// static home page
export const dynamic = "force-static";

export default function Home() {
    return (
        <>
            <Typography variant="h4">CS303 OAuth App</Typography>
            <Typography>Sign in with GitHub to see your profile info.</Typography>
            <SignInButton/>
        </>
    );
}
