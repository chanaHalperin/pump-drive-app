import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import { Button } from "@/components/ui/button"

const OptionBar: React.FC = () => {
    const { t } = useTranslation();
    const [selectedOption, setSelectedOption] = useState<string>('today'); // ברירת מחדל

    const handleOptionClick = (option: string) => {
        setSelectedOption(option);
    };

    return (
        <div id="menu-option">
            <Link to={'/today'}>
                <Button
                    className={`btn-option ${selectedOption === 'today' ? 'selected' : ''}`}
                    onClick={() => handleOptionClick('today')}
                >
                    {t('Option1')}
                </Button>
            </Link>
            <Link to={'/opens'}>
                <Button
                    className={`btn-option ${selectedOption === 'opens' ? 'selected' : ''}`}
                    onClick={() => handleOptionClick('opens')}
                >
                    {t('Option2')}
                </Button>
            </Link>
            <Link to={'/archive'}>
                <Button
                    className={`btn-option ${selectedOption === 'archive' ? 'selected' : ''}`}
                    onClick={() => handleOptionClick('archive')}
                >
                    {t('Option3')}
                </Button>
            </Link>
        </div>
    );
};

export default OptionBar;
