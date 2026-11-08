<script setup lang="ts">
import {
  SbButton,
  SbProvider,
  SbSheet,
  SbSheetBody,
  SbSheetClose,
  SbSheetContent,
  SbSheetDescription,
  SbSheetFooter,
  SbSheetHeader,
  SbSheetTitle,
  SbSheetTrigger,
} from '@static-bloom/vue'

const sides = ['left', 'right'] as const
</script>

<template>
  <SbProvider>
    <div class="flex flex-wrap items-center gap-3">
      <SbSheet v-for="side in sides" :key="side">
        <SbSheetTrigger as-child>
          <SbButton variant="outline">Crew roster ({{ side }})</SbButton>
        </SbSheetTrigger>
        <SbSheetContent :side="side">
          <SbSheetHeader>
            <SbSheetTitle>Crew roster</SbSheetTitle>
            <SbSheetDescription>Four members online, two on a job.</SbSheetDescription>
          </SbSheetHeader>
          <SbSheetBody>
            <ul class="grid gap-2 text-sm text-fg-muted">
              <li>Driver: available</li>
              <li>Netrunner: on a job</li>
              <li>Medic: available</li>
              <li>Fixer: on a job</li>
            </ul>
          </SbSheetBody>
          <SbSheetFooter>
            <SbSheetClose as-child>
              <SbButton>Done</SbButton>
            </SbSheetClose>
          </SbSheetFooter>
        </SbSheetContent>
      </SbSheet>
    </div>
  </SbProvider>
</template>
