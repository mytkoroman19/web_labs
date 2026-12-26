import PrimaryButton from "./PrimaryButton";
import "./ErrorMessage.css";

function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-message" role="alert">
      <p className="error-message__title">Something went wrong</p>
      <p className="error-message__text">{message}</p>
      {onRetry && (
        <PrimaryButton variant="filled" onClick={onRetry}>
          Try again
        </PrimaryButton>
      )}
    </div>
  );
}

export default ErrorMessage;
