<script setup lang="ts">
import {
  SbPopover,
  SbPopoverClose,
  SbPopoverContent,
  SbPopoverTrigger,
  type SbPopoverContentProps,
} from '../../../src/components/overlays'

defineProps<{ side?: SbPopoverContentProps['side']; sideOffset?: number }>()
</script>

<template>
  <div style="display: flex; justify-content: center; padding-top: 320px">
    <SbPopover>
      <SbPopoverTrigger>Netrunner build</SbPopoverTrigger>
      <SbPopoverContent :side="side" :side-offset="sideOffset" aria-label="Netrunner build">
        <label>Cyberdeck <input type="text" name="deck" /></label>
        <SbPopoverClose>Done</SbPopoverClose>
      </SbPopoverContent>
    </SbPopover>
  </div>
</template>
