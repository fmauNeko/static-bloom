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
} from '../../../src/components/overlays'

const result = ref('kept')
</script>

<template>
  <SbAlertDialog>
    <SbAlertDialogTrigger>Delete save</SbAlertDialogTrigger>
    <SbAlertDialogContent intent="danger">
      <SbAlertDialogHeader>
        <SbAlertDialogTitle>Delete save slot?</SbAlertDialogTitle>
        <SbAlertDialogDescription
          >Slot 3 and its 41 hours of progress are erased.</SbAlertDialogDescription
        >
      </SbAlertDialogHeader>
      <SbAlertDialogFooter>
        <SbAlertDialogCancel>Keep save</SbAlertDialogCancel>
        <SbAlertDialogAction intent="danger" @click="result = 'deleted'"
          >Delete</SbAlertDialogAction
        >
      </SbAlertDialogFooter>
    </SbAlertDialogContent>
  </SbAlertDialog>
  <output aria-label="Save state">{{ result }}</output>
</template>
