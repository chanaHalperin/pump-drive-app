import { useTranslation } from "react-i18next";

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  color?: string; 
  buttonText?: string; 
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  onRetry,
  color = "text-red-600", 
  buttonText,
}) => {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col items-center justify-center py-10">
      <div className={`${color} text-lg font-semibold mb-4`}>{message}</div>
      {onRetry && (
        <button
          className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded"
          onClick={onRetry}
        >
          {buttonText || t("retry")} 
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
