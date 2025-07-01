import React, { useState } from "react";
import { useTranslation } from 'react-i18next';
import { Button } from "@/components/ui/button";
import { useDispatch } from 'react-redux';
import {insertSelected} from '../../redux/slices/OptionBarSelected'
import './OptionBar.css';

const OptionBar: React.FC = () => {
    const { t } = useTranslation();
    const [selectedOption, setSelectedOption] = useState<string>('today');
    const dispatch=useDispatch()

    const handleButtonClick = (option: string) => {
        setSelectedOption(option);
        dispatch(insertSelected(option))
    };

    return (
        <div id="menu-option">
            <Button
                className={`btn-option ${selectedOption === 'today' ? 'selected' : ''}`}
                onClick={() => handleButtonClick('today')}
            >
                {t('Option1')}
            </Button>
            <Button
                className={`btn-option ${selectedOption === 'opens' ? 'selected' : ''}`}
                onClick={() => handleButtonClick('opens')}
            >
                {t('Option2')}
            </Button>
            <Button
                className={`btn-option ${selectedOption === 'archive' ? 'selected' : ''}`}
                onClick={() => handleButtonClick('archive')}
            >
                {t('Option3')}
            </Button>
        </div>
    );
};

export default OptionBar;
