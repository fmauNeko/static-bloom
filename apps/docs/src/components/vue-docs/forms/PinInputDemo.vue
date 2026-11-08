<script setup lang="ts">
import { SbPinInput, SbPinInputInput, SbProvider } from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <SbPinInput aria-label="Depot access code" placeholder="-" otp>
      <SbPinInputInput
        v-for="index in 4"
        :key="index"
        :index="index - 1"
        :aria-label="`Access code digit ${index}`"
      />
    </SbPinInput>
  </SbProvider>
</template>
