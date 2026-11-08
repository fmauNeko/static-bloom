<script lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import type { TextareaVariants } from '../../../theme/textarea'
export interface SbTextareaProps {
  readonly class?: HTMLAttributes['class']
  readonly modelValue?: string | number
  readonly defaultValue?: string | number
  readonly size?: TextareaVariants['size']
  readonly invalid?: boolean
  readonly autoResize?: boolean
}
</script>
<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { useVModel } from '@vueuse/core'
import { FieldControl, Primitive, injectFieldRootContext, useForwardExpose } from 'reka-ui'
import { textarea } from '../../../theme/textarea'
defineOptions({ inheritAttrs: false })
const props = defineProps<SbTextareaProps>()
const emit = defineEmits<{ 'update:modelValue': [value: string | number] }>()
const model = useVModel(props, 'modelValue', emit, {
  passive: true,
  defaultValue: props.defaultValue ?? '',
})
const field = injectFieldRootContext(null)
const { forwardRef, currentElement } = useForwardExpose()
function resize() {
  const element = currentElement.value
  if (props.autoResize && element instanceof HTMLTextAreaElement) {
    element.style.height = 'auto'
    element.style.height = `${element.scrollHeight + element.offsetHeight - element.clientHeight}px`
  }
}
function onInput(event: Event) {
  if (!field && event.target instanceof HTMLTextAreaElement) model.value = event.target.value
  resize()
}
onMounted(resize)
watch([model, () => props.autoResize], resize, { flush: 'post' })
</script>
<template>
  <component
    :is="field ? FieldControl : Primitive"
    :ref="forwardRef"
    v-bind="{ ...$attrs, ...(field ? { modelValue: model } : { value: model }) }"
    as="textarea"
    :aria-invalid="invalid || $attrs['aria-invalid'] || undefined"
    :class="textarea({ size, autoResize, class: normalizeClass(props.class) })"
    @input="onInput"
    @update:model-value="model = $event"
  />
</template>
