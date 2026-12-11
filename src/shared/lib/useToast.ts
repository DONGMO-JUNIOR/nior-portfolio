import { readonly, ref } from 'vue';

export type ToastVariant = 'success' | 'warning' | 'error' | 'info';

export interface ToastItem {
  id: number;
  message: string;
  variant: ToastVariant;
}

const items = ref<ToastItem[]>([]);
let nextId = 0;
const timers = new Map<number, ReturnType<typeof setTimeout>>();

const dismiss = (id: number): void => {
  const timer = timers.get(id);
  if (timer) clearTimeout(timer);
  timers.delete(id);
  items.value = items.value.filter((item) => item.id !== id);
};

const push = (message: string, variant: ToastVariant, duration = 4500): number => {
  const id = ++nextId;
  items.value.push({ id, message, variant });
  timers.set(id, setTimeout(() => dismiss(id), duration));
  return id;
};

export const useToast = () => ({
  toasts: readonly(items),
  success: (message: string) => push(message, 'success'),
  warning: (message: string) => push(message, 'warning'),
  error: (message: string) => push(message, 'error', 6000),
  info: (message: string) => push(message, 'info'),
  dismiss,
});
