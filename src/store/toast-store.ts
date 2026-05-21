import { create } from 'zustand';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export type Toast = {
  id: string;
  message: string;
  description?: string;
  type: ToastType;
  duration?: number;
};

type ToastStore = {
  toasts: Toast[];
  addToast: (message: string, type?: ToastType, description?: string, duration?: number) => void;
  removeToast: (id: string) => void;
};

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  addToast: (message, type = 'success', description, duration = 4000) => {
    const id = Math.random().toString(36).substring(2, 9);
    
    set((state) => ({
      toasts: [...state.toasts, { id, message, description, type, duration }]
    }));

    // Auto dismiss
    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id)
      }));
    }, duration);
  },
  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id)
    }))
}));

// Quick export hooks for simplicity
export const toast = {
  success: (message: string, description?: string) =>
    useToastStore.getState().addToast(message, 'success', description),
  error: (message: string, description?: string) =>
    useToastStore.getState().addToast(message, 'error', description),
  info: (message: string, description?: string) =>
    useToastStore.getState().addToast(message, 'info', description),
  warning: (message: string, description?: string) =>
    useToastStore.getState().addToast(message, 'warning', description)
};
