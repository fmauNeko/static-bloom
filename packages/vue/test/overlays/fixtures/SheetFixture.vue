<script setup lang="ts">
import {
  SbSheet,
  SbSheetClose,
  SbSheetContent,
  SbSheetDescription,
  SbSheetFooter,
  SbSheetHeader,
  SbSheetTitle,
  SbSheetTrigger,
  type SbSheetContentProps,
} from '../../../src/components/overlays'

defineProps<{ side?: SbSheetContentProps['side']; closeLabel?: string }>()
</script>

<template>
  <SbSheet>
    <SbSheetTrigger>Open settings</SbSheetTrigger>
    <SbSheetContent :side="side" :close-label="closeLabel">
      <SbSheetHeader>
        <SbSheetTitle>Settings</SbSheetTitle>
        <SbSheetDescription>Audio, video and controls.</SbSheetDescription>
      </SbSheetHeader>
      <SbSheetFooter>
        <SbSheetClose>Apply</SbSheetClose>
      </SbSheetFooter>
    </SbSheetContent>
  </SbSheet>
</template>
