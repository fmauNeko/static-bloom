<script setup lang="ts">
import { ref } from 'vue'
import { Check } from '@lucide/vue'
import {
  SbButton,
  SbProvider,
  SbStepper,
  SbStepperDescription,
  SbStepperIndicator,
  SbStepperItem,
  SbStepperSeparator,
  SbStepperTitle,
  SbStepperTrigger,
} from '@static-bloom/vue'

const step = ref(2)
const objectives = [
  { title: 'Meet the contact', description: 'Harbor bar, back room' },
  { title: 'Collect the case', description: 'Dockside depot' },
  { title: 'Deliver', description: 'Before dawn' },
]
</script>

<template>
  <SbProvider>
    <SbStepper
      v-slot="{ nextStep, prevStep, isFirstStep, isLastStep }"
      v-model="step"
      aria-label="Job objectives"
      class="w-full flex-wrap"
    >
      <SbStepperItem
        v-for="(objective, index) in objectives"
        :key="objective.title"
        v-slot="{ state }"
        :step="index + 1"
      >
        <SbStepperTrigger>
          <SbStepperIndicator>
            <Check v-if="state === 'completed'" class="size-4" aria-hidden="true" />
            <span v-else>{{ index + 1 }}</span>
          </SbStepperIndicator>
          <SbStepperTitle as="span">{{ objective.title }}</SbStepperTitle>
        </SbStepperTrigger>
        <SbStepperDescription>{{ objective.description }}</SbStepperDescription>
        <SbStepperSeparator v-if="index < objectives.length - 1" />
      </SbStepperItem>
      <div class="flex w-full flex-wrap gap-3 pt-4">
        <SbButton variant="ghost" :disabled="isFirstStep" @click="prevStep">Previous</SbButton>
        <SbButton :disabled="isLastStep" @click="nextStep">Next objective</SbButton>
      </div>
    </SbStepper>
  </SbProvider>
</template>
