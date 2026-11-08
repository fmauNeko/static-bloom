<script setup lang="ts">
import { SbColorSwatch, SbProvider } from '@static-bloom/vue'

const sizes = ['sm', 'md', 'lg'] as const
</script>

<template>
  <SbProvider>
    <div class="flex flex-wrap items-center gap-4">
      <SbColorSwatch
        v-for="size in sizes"
        :key="size"
        color="#ffa73e"
        :size="size"
        :label="`Sodium orange, ${size}`"
      />
      <SbColorSwatch color="#ffa73e" size="lg" shape="square" label="Sodium orange, square" />
      <SbColorSwatch color="#59a7ff80" size="lg" label="Ion blue at half opacity" />
    </div>
  </SbProvider>
</template>
