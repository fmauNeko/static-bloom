<script setup lang="ts">
import {
  SbAccordion,
  SbAccordionContent,
  SbAccordionItem,
  SbAccordionTrigger,
  SbProvider,
} from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <SbAccordion type="single" default-value="brief" collapsible class="w-full max-w-lg">
      <SbAccordionItem value="brief">
        <SbAccordionTrigger>Briefing</SbAccordionTrigger>
        <SbAccordionContent>Pick up the case at the depot and keep it sealed.</SbAccordionContent>
      </SbAccordionItem>
      <SbAccordionItem value="reward">
        <SbAccordionTrigger>Reward</SbAccordionTrigger>
        <SbAccordionContent>4,800 and a new contact at the harbor.</SbAccordionContent>
      </SbAccordionItem>
      <SbAccordionItem value="locked" disabled>
        <SbAccordionTrigger>Classified</SbAccordionTrigger>
        <SbAccordionContent>Requires district clearance.</SbAccordionContent>
      </SbAccordionItem>
    </SbAccordion>
  </SbProvider>
</template>
