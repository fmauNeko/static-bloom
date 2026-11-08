<script lang="ts">
import type { FieldErrorProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbFieldErrorProps extends FieldErrorProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { FieldError, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { field } from '../../../theme/field'
const props = defineProps<SbFieldErrorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <FieldError
    v-bind="forwarded"
    v-slot="scope"
    :class="field().error({ class: normalizeClass(props.class) })"
    ><slot v-bind="scope"
      ><ul v-if="scope.errors.length > 1">
        <li v-for="error in scope.errors" :key="error">{{ error }}</li>
      </ul>
      <template v-else>{{ scope.errors[0] }}</template></slot
    ></FieldError
  >
</template>
