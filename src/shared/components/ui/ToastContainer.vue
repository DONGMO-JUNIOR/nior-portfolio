<script setup lang="ts">
import { useToast, type ToastVariant } from '../../lib/useToast';

const { toasts, dismiss } = useToast();

const variantClasses: Record<ToastVariant, string> = {
  success: 'border-emerald-600 bg-emerald-50 text-emerald-950',
  warning: 'border-amber-500 bg-amber-50 text-amber-950',
  error: 'border-red-600 bg-red-50 text-red-950',
  info: 'border-nior-blue bg-blue-50 text-nior-deep',
};
</script>

<template>
  <section class="fixed right-4 top-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2" aria-label="Notifications" aria-live="polite">
    <TransitionGroup name="toast">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="flex items-start gap-3 rounded-lg border-l-4 p-4 shadow-lg"
        :class="variantClasses[toast.variant]"
        role="alert"
      >
        <p class="min-w-0 flex-1 text-sm">{{ toast.message }}</p>
        <button type="button" class="rounded px-1 font-semibold opacity-70 hover:opacity-100" aria-label="Fermer" @click="dismiss(toast.id)">×</button>
      </div>
    </TransitionGroup>
  </section>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active,
.toast-move {
  transition: all 180ms ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(1rem);
}
</style>
