<script lang="ts">
import type { SliderRootProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
import type { SliderVariants } from '../../../theme/slider'
export interface SbSliderProps extends SliderRootProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: SliderVariants['size']
  readonly thumbLabels?: readonly string[]
}
</script>
<script setup lang="ts">
import { computed } from 'vue'
import {
  SliderRoot,
  SliderTrack,
  SliderRange,
  SliderThumb,
  useForwardPropsEmits,
  type SliderRootEmits,
} from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { slider } from '../../../theme/slider'
const props = defineProps<SbSliderProps>()
const emit = defineEmits<SliderRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'size', 'thumbLabels'), emit)
const ui = computed(() => slider({ size: props.size }))
</script>
<template>
  <SliderRoot
    v-bind="forwarded"
    v-slot="scope"
    :class="ui.root({ class: normalizeClass(props.class) })"
    ><slot v-bind="scope"
      ><SliderTrack :class="ui.track()"><SliderRange :class="ui.range()" /></SliderTrack
      ><SliderThumb
        v-for="(_, index) in scope.modelValue ?? [0]"
        :key="index"
        :aria-label="thumbLabels?.[index] ?? `Value ${index + 1}`"
        :class="ui.thumb()" /></slot
  ></SliderRoot>
</template>
