import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { insertSelected } from "../../redux/slices/OptionBarSelected";
import { Button } from "../ui/button";

const ArchiveTransports = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { t } = useTranslation();
    const changeStatus = () => {
        dispatch(insertSelected("archive"));
        navigate("/transports-list");
    };

    return (
        <>
            <div className="flex items-center justify-center h-screen">
                <Button
                    onClick={changeStatus}
                    className="absolute top-[3vw] ltr:right-[3vw] rtl:left-[3vw] bg-green-500 text-white border-none rounded-[1vw] py-[1vw] px-[3vw] cursor-pointer font-semibold min-w-[50vw] hover:bg-green-700"
                >
                    {t("ArchiveTransports.Go-to-Archive")}
                </Button>
            </div>
        </>
    );
};

export default ArchiveTransports;
