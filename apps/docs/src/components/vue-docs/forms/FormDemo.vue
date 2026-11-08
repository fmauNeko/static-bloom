<script setup lang="ts">
import { ref } from 'vue'
import {
  SbButton,
  SbField,
  SbFieldLabel,
  SbFieldDescription,
  SbFieldError,
  SbForm,
  SbInput,
  SbProvider,
} from '@static-bloom/vue'
const saved = ref(false)
</script>

<template>
  <SbProvider>
    <SbForm class="w-full max-w-sm" @form-submit="saved = true">
      <SbField name="callSign" required>
        <SbFieldLabel>Dispatch call sign</SbFieldLabel>
        <SbInput autocomplete="nickname" />
        <SbFieldDescription>Use the name your crew recognizes.</SbFieldDescription>
        <SbFieldError />
      </SbField>
      <SbButton type="submit" class="justify-self-start">Save call sign</SbButton>
      <p v-if="saved" role="status" class="text-sm text-success">Call sign saved.</p>
    </SbForm>
  </SbProvider>
</template>
