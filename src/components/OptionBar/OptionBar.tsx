import React, { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import { Button } from "@/components/ui/button"
import './OptionBar.css'

const OptionBar: React.FC = () => {
    const { t } = useTranslation();
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const validPaths = ['/today', '/opens', '/archive'];
        if (!validPaths.includes(location.pathname)) {
            navigate('/today', { replace: true });
        }
    }, [location.pathname, navigate]);

    return (
        <div id="menu-option">
            <Link to="/today">
                <Button
                    className={`btn-option ${location.pathname === '/today' ? 'selected' : ''}`}
                >
                    {t('Option1')}
                </Button>
            </Link>
            <Link to="/opens">
                <Button
                    className={`btn-option ${location.pathname === '/opens' ? 'selected' : ''}`}
                >
                    {t('Option2')}
                </Button>
            </Link>
            <Link to="/archive">
                <Button
                    className={`btn-option ${location.pathname === '/archive' ? 'selected' : ''}`}
                >
                    {t('Option3')}
                </Button>
            </Link>
        </div>
    );
};

export default OptionBar;
