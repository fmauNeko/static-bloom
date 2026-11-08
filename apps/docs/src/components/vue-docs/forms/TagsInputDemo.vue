<script setup lang="ts">
import { ref } from 'vue'
import {
  SbProvider,
  SbTagsInput,
  SbTagsInputItem,
  SbTagsInputItemText,
  SbTagsInputItemDelete,
  SbTagsInputInput,
  SbTagsInputClear,
} from '@static-bloom/vue'
const skills = ref(['Driving', 'Repair'])
</script>

<template>
  <SbProvider>
    <SbTagsInput v-model="skills" class="w-full max-w-sm">
      <SbTagsInputItem v-for="skill in skills" :key="skill" :value="skill">
        <SbTagsInputItemText /><SbTagsInputItemDelete :label="`Remove ${skill}`" />
      </SbTagsInputItem>
      <SbTagsInputInput aria-label="Crew skills" placeholder="Add skill, then Enter" />
      <SbTagsInputClear />
    </SbTagsInput>
  </SbProvider>
</template>
