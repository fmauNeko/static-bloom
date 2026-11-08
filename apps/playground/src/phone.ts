import { reactive } from 'vue'
import { contacts, threads } from './data'

export const phoneTabs = ['messages', 'contacts', 'settings'] as const
export type PhoneTab = (typeof phoneTabs)[number]

export function isPhoneTab(value: unknown): value is PhoneTab {
  return typeof value === 'string' && phoneTabs.some((tab) => tab === value)
}

export const demoPin = '0077'

interface PhoneState {
  tab: PhoneTab
  recipientName: string
  unread: Record<string, number>
}

export const phone = reactive<PhoneState>({
  tab: 'messages',
  recipientName: '',
  unread: Object.fromEntries(threads.map((thread) => [thread.contactId, thread.unread])),
})

export function contactName(contactId: string): string {
  return contacts.find((contact) => contact.id === contactId)?.name ?? contactId
}

export function writeTo(name: string): void {
  phone.recipientName = name
  phone.tab = 'messages'
}
