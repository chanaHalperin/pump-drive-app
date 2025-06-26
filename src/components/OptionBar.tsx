import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from 'react-i18next';

const OptionBar: React.FC = () => {
    const { t } = useTranslation();
    const [selectedOption, setSelectedOption] = useState<string | null>(null);

    const handleOptionClick = (option: string) => {
        setSelectedOption(option);
    };

    return (
        <>
            <div id="menu-option">
                <Link to={'/today'}>
                    <button 
                        className={`btn-option ${selectedOption === 'today' ? 'selected' : ''}`} 
                        onClick={() => handleOptionClick('today')}
                    >
                        {t('Option1')}
                    </button>
                </Link>
                <Link to={'/opens'}>
                    <button 
                        className={`btn-option ${selectedOption === 'opens' ? 'selected' : ''}`} 
                        onClick={() => handleOptionClick('opens')}
                    >
                        {t('Option2')}
                    </button>
                </Link>
                <Link to={'/archive'}>
                    <button 
                        className={`btn-option ${selectedOption === 'archive' ? 'selected' : ''}`} 
                        onClick={() => handleOptionClick('archive')}
                    >
                        {t('Option3')}
                    </button>
                </Link>
            </div>
        </>
    );
};

export default OptionBar;
