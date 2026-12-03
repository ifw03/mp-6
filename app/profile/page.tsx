import Typography from "@mui/material/Typography";
import { auth } from "@/auth";
import ProfileCard from "@/components/ProfileCard";
import SignInButton from "@/components/SignInButton";

// rendered on the server on every request
export const dynamic = "force-dynamic";

export default async function Profile() {
    const session = await auth();

    // show the profile if signed in, otherwise the sign in button
    return (
        <>
            <Typography variant="h4">Profile</Typography>
            {
                session?.user
                    ? <ProfileCard user={session.user}/>
                    : <>
                        <Typography>You are not signed in.</Typography>
                        <SignInButton/>
                    </>
            }
        </>
    );
}
