<script lang="ts">
import type { FormRootProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
import type { FormVariants } from '../../../theme/form'
export interface SbFormProps extends FormRootProps {
  readonly class?: HTMLAttributes['class']
  readonly layout?: FormVariants['layout']
}
</script>
<script setup lang="ts">
import { getCurrentInstance } from 'vue'
import { FormRoot, useForwardPropsEmits, useForwardExpose, type FormRootEmits } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { form } from '../../../theme/form'
const props = defineProps<SbFormProps>()
const emit = defineEmits<FormRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'layout'), emit)
const { forwardRef } = useForwardExpose()
const instance = getCurrentInstance()
</script>
<template>
  <FormRoot
    :ref="forwardRef"
    v-bind="forwarded"
    :on-form-submit="instance?.vnode.props?.['onFormSubmit'] ? forwarded.onFormSubmit : undefined"
    :class="form({ layout, class: normalizeClass(props.class) })"
    ><slot
  /></FormRoot>
</template>
