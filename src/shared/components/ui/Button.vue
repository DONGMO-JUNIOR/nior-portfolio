<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

defineOptions({ name: 'UiButton' })

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
type Size = 'sm' | 'md' | 'lg'

const props = withDefaults(
  defineProps<{
    variant?: Variant
    size?: Size
    loading?: boolean
    disabled?: boolean
    type?: 'button' | 'submit' | 'reset'
    to?: string
    href?: string
    target?: '_blank' | '_self'
    rel?: string
  }>(),
  {
    variant: 'primary',
    size: 'md',
    loading: false,
    disabled: false,
    type: 'button',
    to: '',
    href: '',
    target: '_self',
    rel: '',
  },
)

const baseClass =
  'inline-flex items-center justify-center gap-2 rounded-button font-heading font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nior-cyan disabled:cursor-not-allowed disabled:opacity-50'

const variantClasses: Record<Variant, string> = {
  primary: 'bg-nior-primary text-nior-ink hover:brightness-110',
  secondary: 'bg-nior-cyan text-nior-night hover:brightness-95',
  outline: 'border border-nior-ink/30 text-nior-ink hover:border-nior-cyan hover:text-nior-cyan',
  ghost: 'text-nior-cyan hover:bg-nior-cyan/10',
  danger: 'bg-red-700 text-white hover:bg-red-800',
}

const sizeClasses: Record<Size, string> = {
  sm: 'min-h-9 px-3 text-sm',
  md: 'min-h-11 px-4 text-sm',
  lg: 'min-h-12 px-5 text-base',
}

const isButton = computed(() => !props.to && !props.href)
const opensNewTab = computed(() => Boolean(props.href) && props.target === '_blank')

const tag = computed(() => (props.to ? RouterLink : props.href ? 'a' : 'button'))

const tagAttrs = computed(() => {
  if (props.to) return { to: props.to }
  if (props.href) {
    return {
      href: props.href,
      target: props.target,
      rel: opensNewTab.value ? 'noopener noreferrer' : props.rel || undefined,
    }
  }
  return {
    type: props.type,
    disabled: props.disabled || props.loading,
    'aria-busy': props.loading,
  }
})
</script>

<template>
  <component :is="tag" v-bind="tagAttrs" :class="[baseClass, variantClasses[variant], sizeClasses[size]]">
    <span
      v-if="loading && isButton"
      class="size-4 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none"
      aria-hidden="true"
    />
    <slot v-else name="icon-left" />
    <slot />
    <slot name="icon-right" />
    <span v-if="opensNewTab" class="sr-only">(nouvel onglet)</span>
  </component>
</template>
