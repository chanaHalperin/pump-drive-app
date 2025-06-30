import type React from "react";
import refresh from "../assets/images/Refresh arrow.png";


type RefreshButtonProps = {
    onRefresh: () => void;
};


export const RefreshButton = ({ onRefresh }: RefreshButtonProps) =>{
    return <button onClick={onRefresh}><img src={refresh} width='55vw'/></button>
}

