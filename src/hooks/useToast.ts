import { useCallback, useEffect, useState } from "react";

type ToastType = "success" | "error";

interface ToastState {
  message: string;
  type: ToastType;
}

export function useToast() {
  const [toast, setToast] =
    useState<ToastState | null>(null);

  const showToast = useCallback(
    (
      message: string,
      type: ToastType = "success",
    ) => {
      setToast({
        message,
        type,
      });
    },
    [],
  );

  const hideToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => {
      setToast(null);
    }, 2200);

    return () => {
      window.clearTimeout(timer);
    };
  }, [toast]);

  return {
    toast,
    showToast,
    hideToast,
  };
}