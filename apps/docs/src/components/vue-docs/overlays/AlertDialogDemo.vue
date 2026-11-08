<script setup lang="ts">
import { ref } from 'vue'
import {
  SbAlertDialog,
  SbAlertDialogAction,
  SbAlertDialogCancel,
  SbAlertDialogContent,
  SbAlertDialogDescription,
  SbAlertDialogFooter,
  SbAlertDialogHeader,
  SbAlertDialogTitle,
  SbAlertDialogTrigger,
  SbButton,
  SbProvider,
} from '@static-bloom/vue'

const vehicles = ref(3)
</script>

<template>
  <SbProvider>
    <div class="flex flex-wrap items-center gap-4">
      <SbAlertDialog>
        <SbAlertDialogTrigger as-child>
          <SbButton intent="danger" variant="outline" :disabled="vehicles === 0"
            >Scrap vehicle</SbButton
          >
        </SbAlertDialogTrigger>
        <SbAlertDialogContent intent="danger">
          <SbAlertDialogHeader>
            <SbAlertDialogTitle>Scrap this vehicle?</SbAlertDialogTitle>
            <SbAlertDialogDescription
              >Its upgrades are lost and the garage slot is freed. This cannot be
              undone.</SbAlertDialogDescription
            >
          </SbAlertDialogHeader>
          <SbAlertDialogFooter>
            <SbAlertDialogCancel>Keep it</SbAlertDialogCancel>
            <SbAlertDialogAction intent="danger" @click="vehicles -= 1">Scrap</SbAlertDialogAction>
          </SbAlertDialogFooter>
        </SbAlertDialogContent>
      </SbAlertDialog>
      <output class="text-sm text-fg-muted">{{ vehicles }} vehicles in the garage</output>
    </div>
  </SbProvider>
</template>
