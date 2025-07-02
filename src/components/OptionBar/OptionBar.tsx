import React, { useState } from "react";
import { useTranslation } from 'react-i18next';
import { Button } from "../ui/button";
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
                {t('Today')}
            </Button>
            <Button
                className={`btn-option ${selectedOption === 'opens' ? 'selected' : ''}`}
                onClick={() => handleButtonClick('opens')}
            >
                {t('Open')}
            </Button>
            <Button
                className={`btn-option ${selectedOption === 'archive' ? 'selected' : ''}`}
                onClick={() => handleButtonClick('archive')}
            >
                {t('Archived')}
            </Button>
        </div>
    );
};

export default OptionBar;
