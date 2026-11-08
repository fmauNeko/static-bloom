<script setup lang="ts">
import { MessageSquare, Phone } from '@lucide/vue'
import {
  SbAvatar,
  SbAvatarFallback,
  SbButton,
  SbScrollArea,
  SbScrollAreaScrollbar,
  SbScrollAreaThumb,
  SbScrollAreaViewport,
  SbTooltip,
  SbTooltipContent,
  SbTooltipTrigger,
} from '@static-bloom/vue'
import { contacts, type Contact } from '../../data'
import { notify } from '../../game'
import { writeTo } from '../../phone'

const statusText: Record<Contact['status'], string> = {
  online: 'Online',
  away: 'Away',
  busy: 'Busy',
  offline: 'Offline',
}

function call(contact: Contact): void {
  if (contact.status === 'offline') {
    notify({
      title: `${contact.name} is offline`,
      description: 'Leave a message instead.',
      intent: 'warning',
    })
    return
  }
  notify({
    title: `Calling ${contact.name}`,
    description: contact.role,
    intent: 'info',
    duration: 3000,
  })
}
</script>

<template>
  <SbScrollArea class="h-full">
    <SbScrollAreaViewport role="region" aria-label="Contacts">
      <ul class="divide-y divide-line">
        <li v-for="contact in contacts" :key="contact.id" class="flex items-center gap-3 px-4 py-3">
          <SbAvatar size="md" :status="contact.status"
            ><SbAvatarFallback>{{ contact.initials }}</SbAvatarFallback></SbAvatar
          >
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-semibold text-fg">{{ contact.name }}</p>
            <p class="truncate text-sm text-fg-muted">
              {{ contact.role }} · {{ statusText[contact.status] }}
            </p>
          </div>
          <SbTooltip>
            <SbTooltipTrigger as-child>
              <SbButton
                variant="ghost"
                intent="neutral"
                size="sm"
                icon
                :aria-label="`Call ${contact.name}`"
                @click="call(contact)"
              >
                <Phone aria-hidden="true" />
              </SbButton>
            </SbTooltipTrigger>
            <SbTooltipContent>Call</SbTooltipContent>
          </SbTooltip>
          <SbTooltip>
            <SbTooltipTrigger as-child>
              <SbButton
                variant="ghost"
                intent="neutral"
                size="sm"
                icon
                :aria-label="`Message ${contact.name}`"
                @click="writeTo(contact.name)"
              >
                <MessageSquare aria-hidden="true" />
              </SbButton>
            </SbTooltipTrigger>
            <SbTooltipContent>Message</SbTooltipContent>
          </SbTooltip>
        </li>
      </ul>
    </SbScrollAreaViewport>
    <SbScrollAreaScrollbar><SbScrollAreaThumb /></SbScrollAreaScrollbar>
  </SbScrollArea>
</template>
