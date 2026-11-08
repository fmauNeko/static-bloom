<script setup lang="ts">
import {
  SbProvider,
  SbToolbar,
  SbToolbarButton,
  SbToolbarLink,
  SbToolbarSeparator,
  SbToolbarToggleGroup,
  SbToolbarToggleItem,
} from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <SbToolbar aria-label="Dispatch tools" class="flex-wrap">
      <SbToolbarToggleGroup type="single" default-value="local" aria-label="Channel">
        <SbToolbarToggleItem value="local">Local</SbToolbarToggleItem>
        <SbToolbarToggleItem value="crew">Crew</SbToolbarToggleItem>
      </SbToolbarToggleGroup>
      <SbToolbarSeparator />
      <SbToolbarButton>Save</SbToolbarButton>
      <SbToolbarLink href="/vue/">Guide</SbToolbarLink>
    </SbToolbar>
  </SbProvider>
</template>
