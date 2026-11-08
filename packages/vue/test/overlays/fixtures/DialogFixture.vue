<script setup lang="ts">
import { ref } from 'vue'
import {
  SbDialog,
  SbDialogBody,
  SbDialogClose,
  SbDialogContent,
  SbDialogDescription,
  SbDialogFooter,
  SbDialogHeader,
  SbDialogTitle,
  SbDialogTrigger,
  type SbDialogContentProps,
} from '../../../src/components/overlays'

withDefaults(
  defineProps<{
    size?: SbDialogContentProps['size']
    showClose?: boolean
    closeLabel?: string
  }>(),
  { showClose: true },
)

const open = ref(false)
</script>

<template>
  <SbDialog v-model:open="open">
    <SbDialogTrigger>Open job offer</SbDialogTrigger>
    <SbDialogContent :size="size" :show-close="showClose" :close-label="closeLabel">
      <SbDialogHeader>
        <SbDialogTitle>Job offer</SbDialogTitle>
        <SbDialogDescription>Regina needs a netrunner in Watson.</SbDialogDescription>
      </SbDialogHeader>
      <SbDialogBody>
        <label>Callsign <input type="text" name="callsign" /></label>
      </SbDialogBody>
      <SbDialogFooter>
        <SbDialogClose>Decline</SbDialogClose>
        <button type="button">Accept</button>
      </SbDialogFooter>
    </SbDialogContent>
  </SbDialog>
  <output aria-label="Dialog state">{{ open ? 'open' : 'closed' }}</output>
</template>
