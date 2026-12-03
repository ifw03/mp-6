import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import SignOutButton from "@/components/SignOutButton";
import { User } from "@/types/User";

// signed in user's picture, name and email
export default function ProfileCard({user}: Readonly<{user: User}>) {
    return (
        <>
            <Avatar src={user.image ?? undefined} sx={{width: 64, height: 64}}/>
            <Typography>Name: {user.name}</Typography>
            <Typography>Email: {user.email}</Typography>
            <SignOutButton/>
        </>
    );
}
