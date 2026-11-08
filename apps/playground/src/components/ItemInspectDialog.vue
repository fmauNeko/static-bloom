<script setup lang="ts">
import { computed, watch } from 'vue'
import {
  SbBadge,
  SbButton,
  SbDialog,
  SbDialogBody,
  SbDialogClose,
  SbDialogContent,
  SbDialogDescription,
  SbDialogFooter,
  SbDialogHeader,
  SbDialogTitle,
} from '@static-bloom/vue'
import { itemCategories, rarityAccent, type Item } from '../data'
import { focusAutofocusTarget } from '../focus'
import { formatCredits } from '../game'
import { canSell, canUse, dropItem, quantityOf, sellItem, useItem } from '../inventory'

const props = defineProps<{ readonly item: Item | undefined }>()
const open = defineModel<boolean>('open', { required: true })

const quantity = computed(() => (props.item ? quantityOf(props.item) : 0))
const category = computed(
  () => itemCategories.find((entry) => entry.id === props.item?.category)?.label ?? '',
)

// The last unit was used, sold or dropped: there is nothing left to inspect.
watch(quantity, (count) => {
  if (count === 0) open.value = false
})

function use(item: Item): void {
  useItem(item)
  open.value = false
}
</script>

<template>
  <SbDialog v-model:open="open">
    <SbDialogContent
      v-if="item"
      size="md"
      :style="{ '--_r': `var(--sb-${rarityAccent[item.rarity]})` }"
      @open-auto-focus="focusAutofocusTarget"
    >
      <SbDialogHeader>
        <SbDialogTitle>{{ item.name }}</SbDialogTitle>
        <SbDialogDescription>{{ category }} · {{ quantity }} in bag</SbDialogDescription>
      </SbDialogHeader>
      <SbDialogBody class="grid gap-5 sm:grid-cols-[7rem_1fr]">
        <div
          class="grid aspect-square place-items-center rounded-lg border border-line bg-canvas-sunken bg-[radial-gradient(circle_at_50%_50%,color-mix(in_oklab,var(--_r)_24%,transparent),transparent_70%)]"
        >
          <component
            :is="item.icon"
            class="size-14 text-(color:--_r)"
            :stroke-width="1.25"
            aria-hidden="true"
          />
        </div>
        <div class="min-w-0">
          <SbBadge :accent="rarityAccent[item.rarity]" class="capitalize">{{
            item.rarity
          }}</SbBadge>
          <p class="mt-3 text-sm text-fg-muted">{{ item.description }}</p>
          <dl class="mt-4 grid grid-cols-[1fr_auto] gap-x-6 gap-y-1.5 text-sm">
            <template v-for="stat in item.stats" :key="stat.label">
              <dt class="text-fg-muted">{{ stat.label }}</dt>
              <dd class="text-end font-mono tabular-nums text-fg">{{ stat.value }}</dd>
            </template>
            <dt class="text-fg-muted">Weight</dt>
            <dd class="text-end font-mono tabular-nums text-fg">{{ item.weight }} kg</dd>
            <dt class="text-fg-muted">Value</dt>
            <dd class="text-end font-mono tabular-nums text-fg">
              {{ item.value > 0 ? `${formatCredits(item.value)} cr` : 'Contract item' }}
            </dd>
          </dl>
        </div>
      </SbDialogBody>
      <SbDialogFooter>
        <SbButton variant="ghost" intent="danger" class="me-auto" @click="dropItem(item)"
          >Drop one</SbButton
        >
        <SbButton
          variant="outline"
          intent="neutral"
          :disabled="!canSell(item)"
          @click="sellItem(item)"
          >Sell one</SbButton
        >
        <SbButton v-if="item.effect" :disabled="!canUse(item)" data-autofocus @click="use(item)"
          >Use</SbButton
        >
        <SbDialogClose v-else as-child><SbButton data-autofocus>Done</SbButton></SbDialogClose>
      </SbDialogFooter>
    </SbDialogContent>
  </SbDialog>
</template>
