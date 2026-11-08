<script setup lang="ts">
import {
  SbEditable,
  SbEditableArea,
  SbEditablePreview,
  SbEditableInput,
  SbEditableEditTrigger,
  SbEditableSubmitTrigger,
  SbEditableCancelTrigger,
  SbProvider,
} from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <SbEditable
      default-value="Harbor crew"
      activation-mode="none"
      submit-mode="enter"
      role="group"
      aria-label="Crew editor"
      class="w-full max-w-sm"
    >
      <SbEditableArea class="basis-full">
        <SbEditablePreview class="[&[hidden]]:hidden" />
        <SbEditableInput label="Crew name" class="[&[hidden]]:hidden" />
      </SbEditableArea>
      <SbEditableEditTrigger class="bg-panel [&[hidden]]:hidden" />
      <SbEditableSubmitTrigger class="bg-panel [&[hidden]]:hidden" />
      <SbEditableCancelTrigger class="bg-panel [&[hidden]]:hidden" />
    </SbEditable>
  </SbProvider>
</template>
