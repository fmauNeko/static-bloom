<script setup lang="ts">
import { SbAvatar, SbAvatarFallback, SbAvatarGroup, SbProvider } from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <SbAvatarGroup :max="2" label="Delivery crew">
      <SbAvatar status="online"
        ><SbAvatarFallback>AL<span class="sr-only">Alex</span></SbAvatarFallback></SbAvatar
      >
      <SbAvatar
        ><SbAvatarFallback>RN<span class="sr-only">Ren</span></SbAvatarFallback></SbAvatar
      >
      <SbAvatar
        ><SbAvatarFallback>SM<span class="sr-only">Sam</span></SbAvatarFallback></SbAvatar
      >
    </SbAvatarGroup>
  </SbProvider>
</template>
