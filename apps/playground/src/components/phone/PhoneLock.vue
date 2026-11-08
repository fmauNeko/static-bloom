<script setup lang="ts">
import { nextTick, onMounted, ref } from 'vue'
import { LockKeyhole } from '@lucide/vue'
import { SbPinInput, SbPinInputInput } from '@static-bloom/vue'
import { game, notify } from '../../game'
import { demoPin } from '../../phone'

const pin = ref<string[]>([])
const wrong = ref(false)
const root = ref<HTMLElement>()

function onComplete(value: string[]): void {
  if (value.join('') === demoPin) {
    game.phoneUnlocked = true
    notify({ title: 'Phone unlocked', intent: 'success', duration: 2500 })
    return
  }
  wrong.value = true
  pin.value = []
  root.value?.querySelector<HTMLInputElement>('input')?.focus()
}

onMounted(async () => {
  await nextTick()
  root.value?.querySelector<HTMLInputElement>('input')?.focus()
})
</script>

<template>
  <div ref="root" class="flex flex-col items-center justify-center gap-8 px-6 pb-10 text-center">
    <div>
      <p class="font-display text-6xl font-semibold tabular-nums tracking-tight text-fg">21:47</p>
      <p class="mt-1 text-sm text-fg-muted">Saturday, light rain over Harbor Ward</p>
    </div>
    <div class="flex flex-col items-center gap-3">
      <LockKeyhole class="size-5 text-fg-faint" aria-hidden="true" />
      <p
        id="pin-label"
        class="font-display text-sm font-semibold uppercase tracking-wide text-fg-muted"
      >
        Enter PIN
      </p>
      <SbPinInput
        v-model="pin"
        mask
        otp
        placeholder="-"
        aria-labelledby="pin-label"
        @complete="onComplete"
        @update:model-value="wrong = false"
      >
        <SbPinInputInput
          v-for="index in 4"
          :key="index"
          :index="index - 1"
          size="lg"
          :aria-invalid="wrong || undefined"
        />
      </SbPinInput>
      <p v-if="wrong" role="alert" class="text-sm text-danger">Wrong PIN. Try again.</p>
      <p v-else class="text-sm text-fg-subtle">Demo PIN {{ demoPin }}</p>
    </div>
  </div>
</template>
