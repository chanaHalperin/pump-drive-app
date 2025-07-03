import React, { useState } from "react";
import { useTranslation } from 'react-i18next';
import { Button } from "../ui/button";
import { useDispatch } from 'react-redux';
import { insertSelected } from '../../redux/slices/OptionBarSelected'
import './OptionBar.css';

const OptionBar: React.FC = () => {
    const { t } = useTranslation();
    const [selectedOption, setSelectedOption] = useState<string>('today');
    const dispatch = useDispatch()

    const handleButtonClick = (option: string) => {
        setSelectedOption(option);
        dispatch(insertSelected(option))
    };

    const options = [
        { key: 'today', label: t('OptionBar.Today') },
        { key: 'opens', label: t('OptionBar.Open') },
        { key: 'archive', label: t('OptionBar.Archived') },
    ];

    return (
        <div
            id="menu-option"
        >
            {options.map(option => (
                <Button
                    key={option.key}
                    className={`btn-option ${selectedOption === option.key ? 'selected' : ''}`}
                    onClick={() => handleButtonClick(option.key)}
                >
                    {option.label}
                </Button>
            ))}
        </div>
    );
};

export default OptionBar;
