
import { useTranslation } from "react-i18next";

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry }) => {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col items-center justify-center py-10">
      <div className="text-red-600 text-lg font-semibold mb-4">{message}</div>
      {onRetry && (
        <button
          className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded"
          onClick={onRetry}
        >
          {t("retry")}
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
