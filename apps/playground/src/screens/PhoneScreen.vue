<script setup lang="ts">
import { computed } from 'vue'
import { BatteryMedium, Lock, MessageSquare, Settings, Signal, Users } from '@lucide/vue'
import {
  SbBadge,
  SbButton,
  SbTabs,
  SbTabsContent,
  SbTabsIndicator,
  SbTabsList,
  SbTabsTrigger,
} from '@static-bloom/vue'
import PhoneContacts from '../components/phone/PhoneContacts.vue'
import PhoneLock from '../components/phone/PhoneLock.vue'
import PhoneMessages from '../components/phone/PhoneMessages.vue'
import PhoneSettings from '../components/phone/PhoneSettings.vue'
import { game } from '../game'
import { isPhoneTab, phone } from '../phone'

const unreadTotal = computed(() =>
  Object.values(phone.unread).reduce((total, count) => total + count, 0),
)

function onTab(value: string | number): void {
  if (isPhoneTab(value)) phone.tab = value
}
</script>

<template>
  <div class="flex h-full justify-center">
    <section
      aria-label="Phone"
      class="flex h-full max-h-180 w-96 max-w-full flex-col overflow-hidden rounded-2xl border border-line-strong bg-canvas-subtle shadow-lg"
    >
      <header
        class="flex h-9 shrink-0 items-center justify-between px-5 font-mono text-xs text-fg-muted"
      >
        <span class="tabular-nums">21:47</span>
        <span class="flex items-center gap-1.5">
          <Signal class="size-3.5" aria-hidden="true" />
          <BatteryMedium class="size-4" aria-hidden="true" />
          <span class="tabular-nums"><span class="sr-only">Battery </span>78%</span>
          <SbButton
            v-if="game.phoneUnlocked"
            variant="ghost"
            intent="neutral"
            size="xs"
            icon
            aria-label="Lock phone"
            class="ms-1"
            @click="game.phoneUnlocked = false"
          >
            <Lock aria-hidden="true" />
          </SbButton>
        </span>
      </header>

      <PhoneLock v-if="!game.phoneUnlocked" class="min-h-0 flex-1" />

      <SbTabs
        v-else
        :model-value="phone.tab"
        stretch
        size="sm"
        class="min-h-0 flex-1 gap-0"
        @update:model-value="onTab"
      >
        <SbTabsList aria-label="Phone apps" class="px-2">
          <SbTabsTrigger value="messages">
            <MessageSquare class="size-4" aria-hidden="true" />Messages
            <SbBadge
              v-if="unreadTotal > 0"
              size="sm"
              variant="solid"
              :aria-label="`${unreadTotal} unread`"
              >{{ unreadTotal }}</SbBadge
            >
          </SbTabsTrigger>
          <SbTabsTrigger value="contacts"
            ><Users class="size-4" aria-hidden="true" />Contacts</SbTabsTrigger
          >
          <SbTabsTrigger value="settings"
            ><Settings class="size-4" aria-hidden="true" />Settings</SbTabsTrigger
          >
          <SbTabsIndicator />
        </SbTabsList>
        <SbTabsContent value="messages" class="min-h-0 flex-1"><PhoneMessages /></SbTabsContent>
        <SbTabsContent value="contacts" class="min-h-0 flex-1"><PhoneContacts /></SbTabsContent>
        <SbTabsContent value="settings" class="min-h-0 flex-1"><PhoneSettings /></SbTabsContent>
      </SbTabs>
    </section>
  </div>
</template>
