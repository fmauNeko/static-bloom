<script setup lang="ts">
import { computed, ref } from 'vue'
import { Send } from '@lucide/vue'
import {
  SbAvatar,
  SbAvatarFallback,
  SbBadge,
  SbButton,
  SbCombobox,
  SbComboboxAnchor,
  SbComboboxContent,
  SbComboboxEmpty,
  SbComboboxInput,
  SbComboboxItem,
  SbComboboxTrigger,
  SbInput,
  SbScrollArea,
  SbScrollAreaScrollbar,
  SbScrollAreaThumb,
  SbScrollAreaViewport,
  SbTooltip,
  SbTooltipContent,
  SbTooltipTrigger,
} from '@static-bloom/vue'
import { contacts, threads } from '../../data'
import { notify } from '../../game'
import { contactName, phone } from '../../phone'

const draft = ref<string | number>('')
const canSend = computed(() => phone.recipientName !== '' && String(draft.value).trim() !== '')

const rows = computed(() =>
  threads.map((thread) => {
    const contact = contacts.find((entry) => entry.id === thread.contactId)
    return {
      ...thread,
      name: contactName(thread.contactId),
      initials: contact?.initials ?? '?',
      status: contact?.status ?? 'offline',
    }
  }),
)

function openThread(contactId: string): void {
  phone.unread[contactId] = 0
  phone.recipientName = contactName(contactId)
}

function onRecipient(value: unknown): void {
  phone.recipientName = typeof value === 'string' ? value : ''
}

function send(): void {
  if (!canSend.value) return
  notify({
    title: `Message sent to ${phone.recipientName}`,
    description: String(draft.value).trim(),
    intent: 'success',
  })
  draft.value = ''
}
</script>

<template>
  <div class="flex h-full min-h-0 flex-col">
    <SbScrollArea class="min-h-0 flex-1">
      <SbScrollAreaViewport role="region" aria-label="Conversations">
        <ul class="divide-y divide-line">
          <li v-for="row in rows" :key="row.id">
            <button
              type="button"
              class="flex w-full items-start gap-3 px-4 py-3 text-start transition-colors hover:bg-panel-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
              @click="openThread(row.contactId)"
            >
              <SbAvatar size="sm" :status="row.status"
                ><SbAvatarFallback>{{ row.initials }}</SbAvatarFallback></SbAvatar
              >
              <span class="min-w-0 flex-1">
                <span class="flex items-baseline justify-between gap-2">
                  <span class="truncate text-sm font-semibold text-fg">{{ row.name }}</span>
                  <span class="shrink-0 font-mono text-xs text-fg-subtle">{{ row.time }}</span>
                </span>
                <span class="mt-0.5 line-clamp-2 text-sm text-fg-muted">{{ row.preview }}</span>
              </span>
              <SbBadge
                v-if="(phone.unread[row.contactId] ?? 0) > 0"
                size="sm"
                variant="solid"
                class="mt-1"
                :aria-label="`${phone.unread[row.contactId]} unread`"
              >
                {{ phone.unread[row.contactId] }}
              </SbBadge>
            </button>
          </li>
        </ul>
      </SbScrollAreaViewport>
      <SbScrollAreaScrollbar><SbScrollAreaThumb /></SbScrollAreaScrollbar>
    </SbScrollArea>

    <form class="grid gap-2 border-t border-line p-4" @submit.prevent="send">
      <label for="message-to" class="text-xs font-medium text-fg-muted">To</label>
      <SbCombobox :model-value="phone.recipientName" @update:model-value="onRecipient">
        <SbComboboxAnchor>
          <SbComboboxInput id="message-to" size="sm" placeholder="Search contacts" />
          <SbComboboxTrigger label="Show contacts" />
        </SbComboboxAnchor>
        <SbComboboxContent aria-label="Contacts">
          <SbComboboxItem v-for="contact in contacts" :key="contact.id" :value="contact.name">{{
            contact.name
          }}</SbComboboxItem>
          <SbComboboxEmpty>No contact by that name.</SbComboboxEmpty>
        </SbComboboxContent>
      </SbCombobox>
      <div class="flex items-center gap-2">
        <SbInput
          v-model="draft"
          size="sm"
          placeholder="Write a message"
          aria-label="Message"
          class="min-w-0 flex-1"
        />
        <SbTooltip>
          <SbTooltipTrigger as-child>
            <SbButton
              type="submit"
              size="sm"
              icon
              :aria-disabled="!canSend || undefined"
              aria-label="Send message"
              ><Send aria-hidden="true"
            /></SbButton>
          </SbTooltipTrigger>
          <SbTooltipContent>Send message</SbTooltipContent>
        </SbTooltip>
      </div>
    </form>
  </div>
</template>
