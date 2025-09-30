import { useEffect, useState } from "react";
import '../styles/toast.css'

interface ToastProps {
  message: string;
  type?: "success" | "warning" | "error";
  duration?: number;
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right" | "center";
  onClose?: () => void;
}

const Toast = ({
  message,
  type = "success",
  duration = 3000,
  position = "top-right",
  onClose,
}: ToastProps) => {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    const interval = 10;
    const decrement = (interval / duration) * 100;

    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev <= 0) {
          clearInterval(timer);
          return 0;
        }
        return prev - decrement;
      });
    }, interval);

    const timeout = setTimeout(() => {
      onClose?.();
    }, duration);

    return () => {
      clearInterval(timer);
      clearTimeout(timeout);
    };
  }, [duration, onClose]);

  return (
    <div className={`glass-toast ${position} ${type}`}>
      {message}
      <div
        className="toast-progress"
        style={{
          width: `${progress}%`,
          backgroundColor:
            type === "success"
              ? "#198754"
              : type === "warning"
              ? "#ffc107"
              : "#dc3545",
        }}
      ></div>
    </div>
  );
};

export default Toast;
