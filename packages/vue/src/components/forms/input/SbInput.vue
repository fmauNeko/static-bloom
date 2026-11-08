<script lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import type { InputVariants } from '../../../theme/input'
export interface SbInputProps {
  readonly class?: HTMLAttributes['class']
  readonly modelValue?: string | number
  readonly defaultValue?: string | number
  readonly type?: 'text' | 'email' | 'password' | 'search' | 'number' | 'tel' | 'url'
  readonly size?: InputVariants['size']
  readonly invalid?: boolean
}
</script>
<script setup lang="ts">
import { useVModel } from '@vueuse/core'
import { FieldControl, Primitive, injectFieldRootContext, useForwardExpose } from 'reka-ui'
import { input, inputAdornment } from '../../../theme/input'
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<SbInputProps>(), { type: 'text' })
const emit = defineEmits<{ 'update:modelValue': [value: string | number] }>()
const model = useVModel(props, 'modelValue', emit, {
  passive: true,
  defaultValue: props.defaultValue ?? '',
})
const field = injectFieldRootContext(null)
const { forwardRef } = useForwardExpose()
function onInput(event: Event) {
  if (!field && event.target instanceof HTMLInputElement) model.value = event.target.value
}
</script>
<template>
  <div v-if="$slots['leading'] || $slots['trailing']" class="relative min-w-0">
    <span v-if="$slots['leading']" :class="inputAdornment({ side: 'leading' })"
      ><slot name="leading"
    /></span>
    <component
      :is="field ? FieldControl : Primitive"
      :ref="forwardRef"
      v-bind="{ ...$attrs, ...(field ? { modelValue: model } : { value: model }) }"
      as="input"
      :type="type"
      :aria-invalid="invalid || $attrs['aria-invalid'] || undefined"
      :class="
        input({
          size,
          leading: !!$slots['leading'],
          trailing: !!$slots['trailing'],
          class: normalizeClass(props.class),
        })
      "
      @input="onInput"
      @update:model-value="model = $event"
    />
    <span v-if="$slots['trailing']" :class="inputAdornment({ side: 'trailing' })"
      ><slot name="trailing"
    /></span>
  </div>
  <component
    :is="field ? FieldControl : Primitive"
    v-else
    :ref="forwardRef"
    v-bind="{ ...$attrs, ...(field ? { modelValue: model } : { value: model }) }"
    as="input"
    :type="type"
    :aria-invalid="invalid || $attrs['aria-invalid'] || undefined"
    :class="input({ size, class: normalizeClass(props.class) })"
    @input="onInput"
    @update:model-value="model = $event"
  />
</template>
