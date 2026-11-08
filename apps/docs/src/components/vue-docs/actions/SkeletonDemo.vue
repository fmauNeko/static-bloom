<script setup lang="ts">
import { SbProvider, SbSkeleton, SbSpinner } from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <div class="grid w-full max-w-md gap-5">
      <div class="flex items-center gap-4">
        <SbSkeleton shape="circle" />
        <div class="grid min-w-0 flex-1 gap-2">
          <SbSkeleton shape="text" />
          <SbSkeleton shape="text" class="w-2/3" />
        </div>
      </div>
      <SbSkeleton shape="rect" />
      <SbSkeleton static class="h-6" />
      <div class="flex flex-wrap items-center gap-4">
        <SbSpinner size="xs" />
        <SbSpinner size="sm" />
        <SbSpinner />
        <SbSpinner size="lg" intent="primary" label="Loading jobs" />
        <SbSpinner size="xl" intent="secondary" />
        <SbSpinner intent="danger" />
      </div>
    </div>
  </SbProvider>
</template>
