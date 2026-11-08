<script setup lang="ts">
import {
  SbButton,
  SbCard,
  SbCardHeader,
  SbCardTitle,
  SbCardDescription,
  SbCardContent,
  SbCardFooter,
  SbProvider,
} from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <SbCard class="w-full max-w-sm">
      <SbCardHeader>
        <SbCardTitle as="p">Harbor delivery</SbCardTitle>
        <SbCardDescription>Courier contract</SbCardDescription>
      </SbCardHeader>
      <SbCardContent>Collect the sealed parcel at the south depot.</SbCardContent>
      <SbCardFooter><SbButton variant="soft">View route</SbButton></SbCardFooter>
    </SbCard>
  </SbProvider>
</template>
