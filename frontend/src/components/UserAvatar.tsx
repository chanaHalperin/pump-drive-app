import { useEffect, useState } from "react";

import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";

import { disconnectUser, fetchUser } from "../redux/slices/ConnectUser";
import type { AppDispatch, RootState } from "../redux/store/store";
import { logout } from "../services/api/Mock";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "./ui/alert-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "./ui/dropdown-menu";

export default function UserAvatar() {
    const dispatch = useDispatch<AppDispatch>();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            dispatch(fetchUser(token)); //נניח ונזרק שם שגיאה, איפה היא מוצגת
        }
    }, []);

    const { user } = useSelector((state: RootState) => state.user);

    const [openDialog, setOpenDialog] = useState(false);

    const { t } = useTranslation();

    const SignOut = async () => {
        try {
            const res = await logout();
            if (res.status === 200) dispatch(disconnectUser());
            localStorage.clear();
            sessionStorage.clear();
            window.location.href = "/";
        } catch (error) {
            console.error("Logout failed", error);
        }
    };

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Avatar>
                        <AvatarImage
                            src={user?.pictureUrl || undefined}
                        ></AvatarImage>
                        <AvatarFallback className="border-2 border-black rounded-full">
                            {user?.name
                                ? user.name.charAt(0).toUpperCase()
                                : "?"}
                        </AvatarFallback>
                    </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="z-[999999] bg-white shadow-md">
                    <DropdownMenuLabel className="font-normal">
                        <div className="flex flex-col space-y-1">
                            {user?.name && (
                                <p className="text-sm font-medium leading-none">
                                    {user.name}
                                </p>
                            )}
                            {user?.tokenIdForSSO && (
                                <p className="text-xs text-muted-foreground">
                                    {user.tokenIdForSSO}
                                </p>
                            )}
                            {user?.userEmail && (
                                <p className="text-xs text-muted-foreground">
                                    {user.userEmail}
                                </p>
                            )}
                            {user?.userPhone && (
                                <p className="text-xs text-muted-foreground">
                                    {user.userPhone}
                                </p>
                            )}
                        </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />

                    <DropdownMenuItem onClick={() => setOpenDialog(true)}>
                        {t("Avatar.SignOut")}
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <AlertDialog open={openDialog} onOpenChange={setOpenDialog}>
                <AlertDialogContent className="bg-white text-black border border-gray-300 shadow-lg z-50">
                    <AlertDialogHeader>
                        <AlertDialogTitle className="text-xl font-semibold">
                            {t("Avatar.Title")}
                        </AlertDialogTitle>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel
                            className="bg-green-600 text-white hover:bg-green-700"
                            onClick={() => setOpenDialog(false)}
                        >
                            {t("Avatar.Cancel")}
                        </AlertDialogCancel>
                        <AlertDialogAction
                            className="border border-green-600 text-green-600 hover:bg-green-50"
                            onClick={SignOut}
                        >
                            {t("Avatar.Confirm")}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}
