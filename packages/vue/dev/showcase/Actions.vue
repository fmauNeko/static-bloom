<script setup lang="ts">
import { ref } from 'vue'
import { Bold, Italic, Plus, Settings, Skull, Underline, Zap } from '@lucide/vue'
import * as A from '../../src/components/actions'
import type { SbColumn } from '../../src/types'
const pinned = ref(true)
const samples = [
  { name: 'Gateway', latency: 23 },
  { name: 'Relay', latency: 7 },
]
const sampleColumns: readonly SbColumn<(typeof samples)[number]>[] = [
  { key: 'name', label: 'Endpoint', cell: (row) => row.name },
  { key: 'latency', label: 'Latency (ms)', cell: (row) => row.latency, sortable: true },
]

const variants = ['solid', 'soft', 'outline', 'ghost', 'link'] as const
const intents = ['primary', 'secondary', 'neutral', 'info', 'success', 'warning', 'danger'] as const
const sizes = ['xs', 'sm', 'md', 'lg'] as const
const accents = [
  'plasma',
  'laser',
  'ember',
  'sodium',
  'halogen',
  'acid',
  'coolant',
  'frost',
  'ion',
  'ultraviolet',
  'orchid',
  'chrome',
] as const
const badgeVariants = ['solid', 'soft', 'outline'] as const
const alertVariants = ['soft', 'solid', 'outline'] as const
const avatarSizes = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const
const statuses = ['online', 'away', 'busy', 'offline'] as const
const spinnerSizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const cardVariants = ['default', 'flat', 'glass', 'interactive'] as const
const alertIntents = ['info', 'success', 'warning', 'danger', 'neutral'] as const
const progressSizes = ['xs', 'sm', 'md', 'lg'] as const
const hudIntents = ['primary', 'secondary', 'success', 'warning', 'danger'] as const

const pressed = ref(false)
const align = ref('left')
const formats = ref<string[]>(['bold'])
const loading = ref(false)
const rating = ref(3)
const progress = ref(64)
const dismissed = ref(false)
const selectedCard = ref(false)
const sort = ref<'ascending' | 'descending' | 'none'>('ascending')
const rows = [
  { name: 'Johnny', role: 'Rockerboy', status: 'Active' },
  { name: 'Judy', role: 'Technie', status: 'Idle' },
  { name: 'Panam', role: 'Nomad', status: 'Away' },
]
const selectedRow = ref('Judy')
const hp = ref(78)
const externalHref = 'https://example.com'
</script>

<template>
  <div class="min-w-0 space-y-12">
    <h2>Actions</h2>
    <section id="chip" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Chip and icon button</h3>
      <A.SbLayout layout="cluster">
        <A.SbChip v-if="pinned" remove-label="Remove gateway filter" @remove="pinned = false"
          >Gateway</A.SbChip
        >
        <A.SbIconButton
          label="Add gateway filter"
          variant="soft"
          :disabled="pinned"
          @click="pinned = true"
          ><Plus aria-hidden="true"
        /></A.SbIconButton>
      </A.SbLayout>
    </section>
    <section id="data-table" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Data table, stat and meter</h3>
      <A.SbLayout layout="grid">
        <A.SbStat label="Storage use" value="72%" detail="Warning above 85%" />
        <A.SbMeter label="Storage use" :value="72" :low="55" :high="85" :optimum="25" />
      </A.SbLayout>
      <A.SbDataTable
        caption="Observed latency"
        :rows="pinned ? samples.slice(0, 1) : samples"
        :columns="sampleColumns"
        :row-key="(row) => row.name"
        hover
      />
    </section>
    <section id="layout" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Layout, empty state, list and code</h3>
      <A.SbLayout>
        <A.SbEmpty title="No failed requests" description="To investigate an earlier failure:">
          <A.SbList ordered :items="['Check the endpoint status.', 'Read the logs.']" />
        </A.SbEmpty>
        <A.SbCode block>pnpm --filter @static-bloom/vue dev</A.SbCode>
      </A.SbLayout>
    </section>

    <section id="button" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Button</h3>
      <div v-for="variant in variants" :key="variant" class="flex flex-wrap items-center gap-2">
        <span class="w-16 font-mono text-xs text-fg-subtle">{{ variant }}</span>
        <A.SbButton v-for="intent in intents" :key="intent" :variant="variant" :intent="intent">{{
          intent
        }}</A.SbButton>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <A.SbButton v-for="size in sizes" :key="size" :size="size">Size {{ size }}</A.SbButton>
        <A.SbButton
          v-for="size in sizes"
          :key="`i${size}`"
          :size="size"
          icon
          variant="outline"
          aria-label="Add"
          ><Plus aria-hidden="true"
        /></A.SbButton>
        <A.SbButton><Zap aria-hidden="true" />With icon</A.SbButton>
        <A.SbButton disabled>Disabled</A.SbButton>
        <A.SbButton variant="outline" disabled>Disabled</A.SbButton>
        <A.SbButton :loading="loading" @click="loading = true">{{
          loading ? 'Saving' : 'Click to load'
        }}</A.SbButton>
        <A.SbButton variant="ghost" :disabled="!loading" @click="loading = false">Reset</A.SbButton>
        <A.SbButton as="a" href="#button" variant="soft">As anchor</A.SbButton>
      </div>
      <A.SbButton block variant="soft">Block button</A.SbButton>
      <div class="flex flex-wrap gap-6">
        <A.SbButtonGroup label="View mode"
          ><A.SbButton variant="outline">Day</A.SbButton
          ><A.SbButton variant="outline">Week</A.SbButton
          ><A.SbButton variant="outline">Month</A.SbButton></A.SbButtonGroup
        >
        <A.SbButtonGroup orientation="vertical" label="Order"
          ><A.SbButton variant="soft">Up</A.SbButton
          ><A.SbButton variant="soft">Down</A.SbButton></A.SbButtonGroup
        >
      </div>
    </section>

    <section id="toggle" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Toggle</h3>
      <div class="flex flex-wrap items-center gap-4">
        <A.SbToggle v-model="pressed" aria-label="Bold"><Bold aria-hidden="true" /></A.SbToggle>
        <A.SbToggle variant="outline" aria-label="Italic"><Italic aria-hidden="true" /></A.SbToggle>
        <A.SbToggle disabled aria-label="Underline"><Underline aria-hidden="true" /></A.SbToggle>
        <A.SbToggleGroup v-model="align" type="single" variant="outline" aria-label="Alignment">
          <A.SbToggleGroupItem value="left">Left</A.SbToggleGroupItem>
          <A.SbToggleGroupItem value="center">Center</A.SbToggleGroupItem>
          <A.SbToggleGroupItem value="right">Right</A.SbToggleGroupItem>
        </A.SbToggleGroup>
        <A.SbToggleGroup v-model="formats" type="multiple" aria-label="Format">
          <A.SbToggleGroupItem value="bold" aria-label="Bold"
            ><Bold aria-hidden="true"
          /></A.SbToggleGroupItem>
          <A.SbToggleGroupItem value="italic" aria-label="Italic"
            ><Italic aria-hidden="true"
          /></A.SbToggleGroupItem>
        </A.SbToggleGroup>
      </div>
    </section>

    <section id="toolbar" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Toolbar</h3>
      <A.SbToolbar aria-label="Editor tools">
        <A.SbToolbarToggleGroup type="multiple" aria-label="Text style">
          <A.SbToolbarToggleItem value="bold" aria-label="Bold"
            ><Bold aria-hidden="true"
          /></A.SbToolbarToggleItem>
          <A.SbToolbarToggleItem value="italic" aria-label="Italic"
            ><Italic aria-hidden="true"
          /></A.SbToolbarToggleItem>
        </A.SbToolbarToggleGroup>
        <A.SbToolbarSeparator />
        <A.SbToolbarButton>Share</A.SbToolbarButton>
        <A.SbToolbarButton icon aria-label="Settings"
          ><Settings aria-hidden="true"
        /></A.SbToolbarButton>
        <A.SbToolbarLink href="#toolbar">Docs</A.SbToolbarLink>
      </A.SbToolbar>
    </section>

    <section id="badge" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Badge</h3>
      <div
        v-for="variant in badgeVariants"
        :key="variant"
        class="flex flex-wrap items-center gap-2"
      >
        <A.SbBadge
          v-for="intent in intents"
          :key="intent"
          :variant="variant"
          :intent="intent"
          dot
          >{{ intent }}</A.SbBadge
        >
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <A.SbBadge v-for="accent in accents" :key="accent" :accent="accent">{{ accent }}</A.SbBadge>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <A.SbBadge size="sm">Small</A.SbBadge><A.SbBadge size="md">Medium</A.SbBadge
        ><A.SbBadge size="lg">Large</A.SbBadge>
      </div>
    </section>

    <section id="kbd" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Kbd and key hints</h3>
      <div class="flex flex-wrap items-center gap-4">
        <A.SbKbd size="sm">Esc</A.SbKbd><A.SbKbd>Enter</A.SbKbd><A.SbKbd size="lg">Tab</A.SbKbd
        ><A.SbKbd highlight>F</A.SbKbd>
        <A.SbKeyHint :keys="['Ctrl', 'K']" label="Search" />
        <A.SbKeyHint :keys="['Shift', 'Alt', 'R']" label="Reload" highlight />
        <A.SbKeyHint :keys="['Enter']" label="Confirm (disabled)" disabled />
      </div>
    </section>

    <section id="card" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Card</h3>
      <div class="grid min-w-0 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <A.SbCard v-for="variant in cardVariants" :key="variant" :variant="variant">
          <A.SbCardHeader
            ><A.SbCardTitle>{{ variant }}</A.SbCardTitle
            ><A.SbCardDescription>Card variant</A.SbCardDescription></A.SbCardHeader
          >
          <A.SbCardContent>Scanning the district for signals.</A.SbCardContent>
          <A.SbCardFooter><A.SbButton size="sm" variant="soft">Open</A.SbButton></A.SbCardFooter>
        </A.SbCard>
      </div>
      <A.SbCard
        variant="interactive"
        :selected="selectedCard"
        as="button"
        type="button"
        class="max-w-xs text-start"
        @click="selectedCard = !selectedCard"
      >
        <A.SbCardHeader
          ><A.SbCardTitle
            >Selectable ({{ selectedCard ? 'selected' : 'idle' }})</A.SbCardTitle
          ></A.SbCardHeader
        >
        <A.SbCardContent>Click to toggle the selected ring.</A.SbCardContent>
      </A.SbCard>
    </section>

    <section id="separator" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Separator</h3>
      <A.SbSeparator />
      <A.SbSeparator label="Section" />
      <A.SbSeparator neon />
      <A.SbSeparator neon label="Neon" />
      <div class="flex h-8 items-center">
        <span>One</span><A.SbSeparator orientation="vertical" /><span>Two</span
        ><A.SbSeparator orientation="vertical" neon /><span>Three</span>
      </div>
    </section>

    <section id="avatar" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Avatar</h3>
      <div class="flex flex-wrap items-end gap-3">
        <A.SbAvatar v-for="size in avatarSizes" :key="size" :size="size"
          ><A.SbAvatarFallback>JS</A.SbAvatarFallback></A.SbAvatar
        >
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <A.SbAvatar v-for="status in statuses" :key="status" :status="status" size="lg"
          ><A.SbAvatarFallback>{{ status[0] }}</A.SbAvatarFallback></A.SbAvatar
        >
        <A.SbAvatar square size="lg" status="online"
          ><A.SbAvatarFallback>SQ</A.SbAvatarFallback></A.SbAvatar
        >
        <A.SbAvatar size="lg"
          ><A.SbAvatarImage src="/missing-avatar.png" alt="Missing" /><A.SbAvatarFallback
            >FB</A.SbAvatarFallback
          ></A.SbAvatar
        >
      </div>
      <A.SbAvatarGroup :max="3" label="Crew">
        <A.SbAvatar v-for="n in ['A', 'B', 'C', 'D', 'E']" :key="n"
          ><A.SbAvatarFallback>{{ n }}</A.SbAvatarFallback></A.SbAvatar
        >
      </A.SbAvatarGroup>
    </section>

    <section id="aspect-ratio" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Aspect ratio</h3>
      <div class="grid max-w-2xl grid-cols-3 gap-4">
        <A.SbAspectRatio :ratio="16 / 9"
          ><div class="grid size-full place-items-center font-mono text-xs text-fg-muted">
            16:9
          </div></A.SbAspectRatio
        >
        <A.SbAspectRatio :ratio="1"
          ><div class="grid size-full place-items-center font-mono text-xs text-fg-muted">
            1:1
          </div></A.SbAspectRatio
        >
        <A.SbAspectRatio :ratio="3 / 4"
          ><div class="grid size-full place-items-center font-mono text-xs text-fg-muted">
            3:4
          </div></A.SbAspectRatio
        >
      </div>
    </section>

    <section id="skeleton" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Skeleton and spinner</h3>
      <div class="flex max-w-md items-center gap-4">
        <A.SbSkeleton shape="circle" />
        <div class="min-w-0 flex-1 space-y-2">
          <A.SbSkeleton shape="text" /><A.SbSkeleton shape="text" class="w-2/3" />
        </div>
      </div>
      <A.SbSkeleton shape="rect" class="max-w-md" />
      <A.SbSkeleton static class="h-6 max-w-md" />
      <div class="flex flex-wrap items-center gap-4">
        <A.SbSpinner v-for="size in spinnerSizes" :key="size" :size="size" />
        <A.SbSpinner v-for="intent in intents" :key="intent" :intent="intent" />
      </div>
    </section>

    <section id="alert" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Alert</h3>
      <div class="grid min-w-0 gap-3 xl:grid-cols-3">
        <div v-for="variant in alertVariants" :key="variant" class="min-w-0 space-y-3">
          <A.SbAlert
            v-for="intent in alertIntents"
            :key="intent"
            :variant="variant"
            :intent="intent"
          >
            <A.SbAlertTitle>{{ intent }} {{ variant }}</A.SbAlertTitle>
            <A.SbAlertDescription>Something worth knowing happened.</A.SbAlertDescription>
          </A.SbAlert>
        </div>
      </div>
      <A.SbAlert v-show="!dismissed" intent="primary" dismissible @dismiss="dismissed = true">
        <A.SbAlertTitle>Dismissible</A.SbAlertTitle
        ><A.SbAlertDescription>Press the close button to remove this.</A.SbAlertDescription>
      </A.SbAlert>
      <A.SbButton v-show="dismissed" size="sm" variant="outline" @click="dismissed = false"
        >Restore alert</A.SbButton
      >
    </section>

    <section id="link" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Link</h3>
      <p class="flex flex-wrap items-center gap-6">
        <A.SbLink href="#link">Default</A.SbLink>
        <A.SbLink href="#link" variant="muted">Muted</A.SbLink>
        <A.SbLink href="#link" variant="subtle">Subtle</A.SbLink>
        <A.SbLink :href="externalHref" external>External</A.SbLink>
        <A.SbLink href="#link" disabled>Disabled</A.SbLink>
      </p>
    </section>

    <section id="progress" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Progress</h3>
      <div class="max-w-xl space-y-3">
        <A.SbProgress
          v-for="intent in intents"
          :key="intent"
          :model-value="progress"
          :intent="intent"
          label="Progress"
        />
        <A.SbProgress
          v-for="size in progressSizes"
          :key="size"
          :model-value="progress"
          :size="size"
          glow
          label="Glow"
        />
        <A.SbProgress :model-value="null" label="Indeterminate" />
        <div class="flex gap-2">
          <A.SbButton size="sm" variant="outline" @click="progress = Math.max(0, progress - 10)"
            >-10</A.SbButton
          ><A.SbButton size="sm" variant="outline" @click="progress = Math.min(100, progress + 10)"
            >+10</A.SbButton
          >
        </div>
      </div>
    </section>

    <section id="rating" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Rating</h3>
      <div class="flex flex-wrap items-center gap-6">
        <A.SbRating v-model="rating" label="Interactive" />
        <A.SbRating v-model="rating" size="sm" label="Small" />
        <A.SbRating v-model="rating" size="lg" label="Large" />
        <A.SbRating :model-value="rating" disabled label="Disabled" />
        <A.SbRating :model-value="3.5" readonly label="Readonly" />
      </div>
    </section>

    <section id="table" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Table</h3>
      <div class="grid min-w-0 gap-6 xl:grid-cols-2">
        <A.SbTable striped hover>
          <A.SbTableCaption>Crew roster</A.SbTableCaption>
          <A.SbTableHeader
            ><A.SbTableRow>
              <A.SbTableHead
                :sort="sort"
                @click="sort = sort === 'ascending' ? 'descending' : 'ascending'"
                >Name</A.SbTableHead
              >
              <A.SbTableHead>Role</A.SbTableHead><A.SbTableHead>Status</A.SbTableHead>
            </A.SbTableRow></A.SbTableHeader
          >
          <A.SbTableBody>
            <A.SbTableRow
              v-for="row in rows"
              :key="row.name"
              :selected="row.name === selectedRow"
              @click="selectedRow = row.name"
            >
              <A.SbTableCell>{{ row.name }}</A.SbTableCell><A.SbTableCell>{{
                row.role
              }}</A.SbTableCell
              ><A.SbTableCell>{{ row.status }}</A.SbTableCell>
            </A.SbTableRow>
          </A.SbTableBody>
          <A.SbTableFooter
            ><A.SbTableRow
              ><A.SbTableCell :colspan="3">3 members</A.SbTableCell></A.SbTableRow
            ></A.SbTableFooter
          >
        </A.SbTable>
        <A.SbTable compact>
          <A.SbTableCaption>Compact</A.SbTableCaption>
          <A.SbTableHeader
            ><A.SbTableRow
              ><A.SbTableHead sort="none">Name</A.SbTableHead
              ><A.SbTableHead>Role</A.SbTableHead></A.SbTableRow
            ></A.SbTableHeader
          >
          <A.SbTableBody
            ><A.SbTableRow v-for="row in rows" :key="row.name"
              ><A.SbTableCell>{{ row.name }}</A.SbTableCell
              ><A.SbTableCell>{{ row.role }}</A.SbTableCell></A.SbTableRow
            ></A.SbTableBody
          >
        </A.SbTable>
      </div>
    </section>

    <section id="hud" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">HUD</h3>
      <div class="grid min-w-0 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <A.SbHudPanel
          v-for="intent in hudIntents"
          :key="intent"
          :intent="intent"
          :title="`Status ${intent}`"
          status
        >
          <template #actions
            ><A.SbButton size="xs" variant="ghost" icon aria-label="Settings"
              ><Settings aria-hidden="true" /></A.SbButton
          ></template>
          <A.SbStatBar label="Health" :value="hp" :intent="intent" glow />
        </A.SbHudPanel>
        <A.SbHudPanel title="Scanlines" scanlines intent="info">Signal acquired.</A.SbHudPanel>
        <A.SbHudPanel title="Solid" solid :brackets="false"
          >No brackets, opaque surface.</A.SbHudPanel
        >
        <A.SbHudPanel>Headerless panel body.</A.SbHudPanel>
      </div>
      <div class="max-w-xl space-y-3">
        <A.SbStatBar label="Shield" :value="hp" size="sm" intent="info" />
        <A.SbStatBar label="Stamina" :value="hp" size="md" intent="success" :segments="20"
          ><template #icon><Zap aria-hidden="true" /></template
        ></A.SbStatBar>
        <A.SbStatBar label="Hull" :value="hp" size="lg" intent="warning" glow />
        <A.SbStatBar label="Critical" :value="12" intent="danger" critical glow
          ><template #icon><Skull aria-hidden="true" /></template
        ></A.SbStatBar>
        <div class="flex gap-2">
          <A.SbButton size="sm" variant="outline" @click="hp = Math.max(0, hp - 10)">-10</A.SbButton
          ><A.SbButton size="sm" variant="outline" @click="hp = Math.min(100, hp + 10)"
            >+10</A.SbButton
          >
        </div>
      </div>
      <div class="flex flex-wrap items-center gap-8 text-3xl">
        <A.SbNeonText intent="primary">Primary</A.SbNeonText>
        <A.SbNeonText intent="secondary">Secondary</A.SbNeonText>
        <A.SbNeonText intent="success" glow="bloom">Success</A.SbNeonText>
        <A.SbNeonText intent="danger" flicker>Flicker</A.SbNeonText>
        <A.SbNeonText gradient as="strong">Gradient</A.SbNeonText>
        <A.SbNeonText intent="info" glow="none">No glow</A.SbNeonText>
      </div>
    </section>
  </div>
</template>
