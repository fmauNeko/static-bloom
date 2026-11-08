<script setup lang="ts">
import { ref } from 'vue'
import {
  SbButton,
  SbDialog,
  SbDialogBody,
  SbDialogClose,
  SbDialogContent,
  SbDialogDescription,
  SbDialogFooter,
  SbDialogHeader,
  SbDialogTitle,
  SbDialogTrigger,
  SbProvider,
} from '@static-bloom/vue'

const open = ref(false)
const answer = ref('No answer yet')
</script>

<template>
  <SbProvider>
    <div class="flex flex-wrap items-center gap-4">
      <SbDialog v-model:open="open">
        <SbDialogTrigger as-child>
          <SbButton>View contract</SbButton>
        </SbDialogTrigger>
        <SbDialogContent>
          <SbDialogHeader>
            <SbDialogTitle>Courier run: Harbor district</SbDialogTitle>
            <SbDialogDescription
              >Deliver a sealed case to the dockside depot before dawn.</SbDialogDescription
            >
          </SbDialogHeader>
          <SbDialogBody>
            <p class="text-fg-muted">
              Payout 4,800. The route crosses two checkpoints; a clean vehicle is advised.
            </p>
          </SbDialogBody>
          <SbDialogFooter>
            <SbDialogClose as-child>
              <SbButton variant="ghost" @click="answer = 'Declined'">Decline</SbButton>
            </SbDialogClose>
            <SbDialogClose as-child>
              <SbButton @click="answer = 'Accepted'">Accept contract</SbButton>
            </SbDialogClose>
          </SbDialogFooter>
        </SbDialogContent>
      </SbDialog>
      <output class="text-sm text-fg-muted">{{ answer }}</output>
    </div>
  </SbProvider>
</template>
