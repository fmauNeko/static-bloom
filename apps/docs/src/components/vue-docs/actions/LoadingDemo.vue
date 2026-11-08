<script setup lang="ts">
import { SbProvider, SbSkeleton, SbSpinner } from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <div class="flex w-full max-w-sm items-center gap-4">
      <SbSkeleton shape="circle" />
      <div class="min-w-0 flex-1 space-y-2">
        <SbSkeleton shape="text" /><SbSkeleton shape="text" class="w-2/3" />
      </div>
      <SbSpinner label="Loading crew roster" />
    </div>
  </SbProvider>
</template>
