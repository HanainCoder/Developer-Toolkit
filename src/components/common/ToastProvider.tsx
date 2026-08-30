import {
  createContext,
  useContext,
  type ReactNode,
} from "react";

import Toast from "./Toast";
import { useToast } from "../../hooks/useToast";

type ToastType = "success" | "error";

interface ToastContextValue {
  showToast: (
    message: string,
    type?: ToastType,
  ) => void;
}

const ToastContext =
  createContext<ToastContextValue | null>(null);

interface ToastProviderProps {
  children: ReactNode;
}

export function ToastProvider({
  children,
}: ToastProviderProps) {
  const {
    toast,
    showToast,
    hideToast,
  } = useToast();

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={hideToast}
        />
      )}
    </ToastContext.Provider>
  );
}

export function useGlobalToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error(
      "useGlobalToast must be used inside ToastProvider.",
    );
  }

  return context;
}