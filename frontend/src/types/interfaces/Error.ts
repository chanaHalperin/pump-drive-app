export interface ErrorMessageProps {
    message: string;
    onRetry?: () => void;
    color?: string;
    buttonText?: string;
}
