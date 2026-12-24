<script setup lang="ts">
import { computed, ref } from 'vue'
import { Check } from '@lucide/vue'
import * as N from '../../src/components/navigation'

const sizes = ['sm', 'md', 'lg'] as const
const tabVariants = ['underline', 'pill'] as const
const accordionVariants = ['default', 'boxed', 'ghost'] as const
const app = ref<string | number>('messages')
const mission = ref(2)
const jobsPage = ref(2)
const intel = ref(true)
type Skill = { name: string; children?: Skill[] }
const skills: Skill[] = [
  { name: 'Intelligence', children: [{ name: 'Overclock' }, { name: 'Queue mastery' }] },
  { name: 'Technical ability', children: [{ name: 'Edgerunner' }, { name: 'Chrome license' }] },
  { name: 'Cool' },
]
const selectedSkill = ref<Skill>({ name: 'Overclock' })
const expanded = ref(['Intelligence'])
const jobNames = [
  'Ghost in the wire',
  'Cold storage',
  'Neon requiem',
  'Signal lost',
  'Last transmission',
  'Static bloom',
]
const visibleJobs = computed(() => jobNames.slice((jobsPage.value - 1) * 2, jobsPage.value * 2))
const objectives = ['Meet the fixer', 'Retrieve the shard', 'Leave the district']
</script>

<template>
  <div class="min-w-0 space-y-12">
    <h2>Navigation</h2>
    <section id="navbar" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Navbar and sidenav</h3>
      <N.SbNavbar label="Example navigation bar">
        <template #brand><N.SbNavbarBrand href="#navbar">Relay console</N.SbNavbarBrand></template>
        <N.SbNavbarLink href="#navbar" current>Endpoints</N.SbNavbarLink>
        <N.SbNavbarLink href="#tree">Audit logs</N.SbNavbarLink>
        <template #actions><N.SbNavbarActions>ops@relay</N.SbNavbarActions></template>
      </N.SbNavbar>
      <N.SbSidenav label="Example routes">
        <N.SbSidenavGroup label="Traffic">
          <N.SbSidenavList>
            <N.SbSidenavItem
              ><N.SbSidenavLink href="#tabs" current>Routes</N.SbSidenavLink></N.SbSidenavItem
            >
            <N.SbSidenavItem
              ><N.SbSidenavLink href="#pagination">Rate limits</N.SbSidenavLink></N.SbSidenavItem
            >
          </N.SbSidenavList>
        </N.SbSidenavGroup>
      </N.SbSidenav>
    </section>
    <section id="tabs" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Phone apps</h3>
      <N.SbTabs v-model="app" stretch>
        <N.SbTabsList aria-label="Phone apps">
          <N.SbTabsTrigger value="messages">Messages</N.SbTabsTrigger>
          <N.SbTabsTrigger value="contacts">Contacts</N.SbTabsTrigger>
          <N.SbTabsTrigger value="wallet" disabled>Wallet</N.SbTabsTrigger>
          <N.SbTabsIndicator />
        </N.SbTabsList>
        <N.SbTabsContent value="messages"
          ><p class="rounded-md bg-canvas-subtle p-4 text-fg-muted">
            Regina: Got a lead on a missing shard. Check your journal.
          </p></N.SbTabsContent
        >
        <N.SbTabsContent value="contacts"
          ><p class="rounded-md bg-canvas-subtle p-4 text-fg-muted">
            Regina Jones / Dakota Smith / Wakako Okada
          </p></N.SbTabsContent
        >
      </N.SbTabs>
      <div class="grid min-w-0 gap-6 xl:grid-cols-2">
        <div v-for="variant in tabVariants" :key="variant" class="min-w-0 space-y-4">
          <N.SbTabs
            v-for="size in sizes"
            :key="size"
            :variant="variant"
            :size="size"
            default-value="map"
          >
            <N.SbTabsList :aria-label="`${variant} ${size}`">
              <N.SbTabsTrigger value="map">Map</N.SbTabsTrigger
              ><N.SbTabsTrigger value="journal">Journal</N.SbTabsTrigger><N.SbTabsIndicator />
            </N.SbTabsList>
            <N.SbTabsContent value="map"
              >{{ variant }} / {{ size }} / Watson district</N.SbTabsContent
            >
            <N.SbTabsContent value="journal">Active contracts</N.SbTabsContent>
          </N.SbTabs>
        </div>
        <N.SbTabs
          v-for="variant in tabVariants"
          :key="`vertical-${variant}`"
          :variant="variant"
          orientation="vertical"
          default-value="audio"
        >
          <N.SbTabsList :aria-label="`Vertical ${variant} settings`"
            ><N.SbTabsTrigger value="audio">Audio</N.SbTabsTrigger
            ><N.SbTabsTrigger value="video">Video</N.SbTabsTrigger><N.SbTabsIndicator
          /></N.SbTabsList>
          <N.SbTabsContent value="audio">Dialogue and ambient volume.</N.SbTabsContent
          ><N.SbTabsContent value="video">Display and accessibility options.</N.SbTabsContent>
        </N.SbTabs>
      </div>
    </section>

    <section id="stepper" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Mission objectives</h3>
      <N.SbStepper
        v-model="mission"
        aria-label="Mission objectives"
        class="flex-wrap"
        v-slot="{ nextStep, prevStep, isLastStep, isFirstStep }"
      >
        <N.SbStepperItem
          v-for="(title, index) in objectives"
          :key="title"
          :step="index + 1"
          v-slot="{ state }"
        >
          <N.SbStepperTrigger
            ><N.SbStepperIndicator
              ><Check v-if="state === 'completed'" class="size-4" aria-hidden="true" /><span
                v-else
                >{{ index + 1 }}</span
              ></N.SbStepperIndicator
            ><N.SbStepperTitle as="span">{{ title }}</N.SbStepperTitle></N.SbStepperTrigger
          >
          <N.SbStepperDescription>{{
            ['Contact confirmed', 'Search the archive', 'Return to the safehouse'][index]
          }}</N.SbStepperDescription><N.SbStepperSeparator v-if="index < 2" />
        </N.SbStepperItem>
        <div class="flex w-full flex-wrap gap-3 pt-4">
          <button
            type="button"
            :disabled="isFirstStep"
            class="min-h-11 rounded-md px-4 text-fg-muted hover:bg-panel-hover disabled:text-fg-disabled focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            @click="prevStep"
          >
            Previous objective
          </button>
          <button
            type="button"
            :disabled="isLastStep"
            class="min-h-11 rounded-md bg-primary px-4 font-semibold text-on-primary hover:bg-primary/90 disabled:bg-panel disabled:text-fg-disabled focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            @click="nextStep"
          >
            Next objective
          </button>
        </div>
      </N.SbStepper>
      <N.SbStepper
        orientation="vertical"
        :default-value="2"
        :linear="false"
        aria-label="Vertical mission history"
      >
        <N.SbStepperItem
          v-for="(title, index) in objectives"
          :key="title"
          :step="index + 1"
          :disabled="index === 2"
        >
          <N.SbStepperTrigger
            ><N.SbStepperIndicator /><N.SbStepperTitle as="span">{{
              title
            }}</N.SbStepperTitle></N.SbStepperTrigger
          >
          <N.SbStepperDescription class="ps-12">{{
            index === 2 ? 'Unavailable until extraction' : 'Mission history'
          }}</N.SbStepperDescription><N.SbStepperSeparator v-if="index < 2" />
        </N.SbStepperItem>
      </N.SbStepper>
    </section>

    <section id="accordion" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Contract details</h3>
      <div class="grid min-w-0 gap-6 xl:grid-cols-3">
        <N.SbAccordion
          v-for="variant in accordionVariants"
          :key="variant"
          :variant="variant"
          :type="variant === 'boxed' ? 'multiple' : 'single'"
          :default-value="variant === 'boxed' ? ['brief'] : 'brief'"
          collapsible
        >
          <N.SbAccordionItem value="brief"
            ><N.SbAccordionTrigger>{{ variant }} briefing</N.SbAccordionTrigger
            ><N.SbAccordionContent
              >Find the archive in Kabuki. Keep the shard intact.</N.SbAccordionContent
            ></N.SbAccordionItem
          >
          <N.SbAccordionItem value="reward"
            ><N.SbAccordionTrigger>Rewards</N.SbAccordionTrigger
            ><N.SbAccordionContent
              >Street cred and a fixer contact.</N.SbAccordionContent
            ></N.SbAccordionItem
          >
          <N.SbAccordionItem value="locked" disabled
            ><N.SbAccordionTrigger>Classified</N.SbAccordionTrigger
            ><N.SbAccordionContent
              >Requires district clearance.</N.SbAccordionContent
            ></N.SbAccordionItem
          >
        </N.SbAccordion>
      </div>
    </section>

    <section id="collapsible" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Optional intel</h3>
      <N.SbCollapsible v-model:open="intel"
        ><N.SbCollapsibleTrigger
          >{{ intel ? 'Hide' : 'Show' }} intercepted message</N.SbCollapsibleTrigger
        ><N.SbCollapsibleContent
          ><p class="px-3 py-4">
            The access terminal is behind the noodle stand. Avoid the street cameras.
          </p></N.SbCollapsibleContent
        ></N.SbCollapsible
      >
      <N.SbCollapsible disabled
        ><N.SbCollapsibleTrigger>Encrypted intel (locked)</N.SbCollapsibleTrigger
        ><N.SbCollapsibleContent>Encrypted message.</N.SbCollapsibleContent></N.SbCollapsible
      >
    </section>

    <section id="navigation-menu" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">City network</h3>
      <N.SbNavigationMenu aria-label="City network">
        <N.SbNavigationMenuList>
          <N.SbNavigationMenuItem value="districts"
            ><N.SbNavigationMenuTrigger>Districts</N.SbNavigationMenuTrigger
            ><N.SbNavigationMenuContent
              ><N.SbNavigationMenuLink href="#tree" active
                >Watson skill network</N.SbNavigationMenuLink
              ><N.SbNavigationMenuLink href="#pagination"
                >Westbrook contracts</N.SbNavigationMenuLink
              ></N.SbNavigationMenuContent
            ></N.SbNavigationMenuItem
          >
          <N.SbNavigationMenuItem value="services"
            ><N.SbNavigationMenuTrigger>Services</N.SbNavigationMenuTrigger
            ><N.SbNavigationMenuContent>
              <N.SbNavigationMenuSub default-value="transport"
                ><N.SbNavigationMenuList
                  ><N.SbNavigationMenuItem value="transport"
                    ><N.SbNavigationMenuTrigger>Transport</N.SbNavigationMenuTrigger
                    ><N.SbNavigationMenuContent class="relative"
                      ><N.SbNavigationMenuLink href="#splitter"
                        >Metro routes</N.SbNavigationMenuLink
                      ></N.SbNavigationMenuContent
                    ></N.SbNavigationMenuItem
                  ></N.SbNavigationMenuList
                ></N.SbNavigationMenuSub
              >
            </N.SbNavigationMenuContent></N.SbNavigationMenuItem
          >
          <N.SbNavigationMenuItem
            ><N.SbNavigationMenuTrigger disabled
              >Restricted</N.SbNavigationMenuTrigger
            ></N.SbNavigationMenuItem
          >
          <N.SbNavigationMenuIndicator />
        </N.SbNavigationMenuList>
        <N.SbNavigationMenuViewport align="start" />
      </N.SbNavigationMenu>
    </section>

    <section id="breadcrumb" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">District path</h3>
      <N.SbBreadcrumb
        ><N.SbBreadcrumbList>
          <N.SbBreadcrumbItem
            ><N.SbBreadcrumbLink href="#tabs">Night City</N.SbBreadcrumbLink></N.SbBreadcrumbItem
          ><N.SbBreadcrumbSeparator />
          <N.SbBreadcrumbItem><N.SbBreadcrumbEllipsis /></N.SbBreadcrumbItem
          ><N.SbBreadcrumbSeparator />
          <N.SbBreadcrumbItem
            ><N.SbBreadcrumbLink href="#navigation-menu"
              >Watson</N.SbBreadcrumbLink
            ></N.SbBreadcrumbItem
          ><N.SbBreadcrumbSeparator />
          <N.SbBreadcrumbItem><N.SbBreadcrumbPage>Kabuki</N.SbBreadcrumbPage></N.SbBreadcrumbItem>
        </N.SbBreadcrumbList></N.SbBreadcrumb
      >
    </section>

    <section id="pagination" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Job board</h3>
      <ul class="divide-y divide-line rounded-md border border-line bg-canvas-subtle">
        <li
          v-for="job in visibleJobs"
          :key="job"
          class="flex items-center justify-between gap-4 p-4"
        >
          <span>{{ job }}</span><span class="text-sm text-success">Open</span>
        </li>
      </ul>
      <N.SbPagination v-model:page="jobsPage" :total="6" :items-per-page="2">
        <N.SbPaginationList v-slot="{ items }"
          ><N.SbPaginationFirst /><N.SbPaginationPrev /><template
            v-for="(item, index) in items"
            :key="index"
            ><N.SbPaginationListItem
              v-if="item.type === 'page'"
              :value="item.value" /><N.SbPaginationEllipsis v-else /></template
          ><N.SbPaginationNext /><N.SbPaginationLast
        /></N.SbPaginationList>
      </N.SbPagination>
      <N.SbPagination
        v-for="size in sizes"
        :key="size"
        :size="size"
        :total="200"
        :items-per-page="10"
        :default-page="5"
        show-edges
        :aria-label="`Job pages ${size}`"
      >
        <N.SbPaginationList v-slot="{ items }"
          ><N.SbPaginationPrev /><template v-for="(item, index) in items" :key="index"
            ><N.SbPaginationListItem
              v-if="item.type === 'page'"
              :value="item.value" /><N.SbPaginationEllipsis v-else /></template
          ><N.SbPaginationNext
        /></N.SbPaginationList>
      </N.SbPagination>
      <N.SbPagination disabled :total="30" :items-per-page="10" aria-label="Offline job pages"
        ><N.SbPaginationList
          ><N.SbPaginationPrev /><N.SbPaginationListItem
            :value="1" /><N.SbPaginationNext /></N.SbPaginationList
      ></N.SbPagination>
    </section>

    <section id="tree" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Skill tree</h3>
      <div class="grid min-w-0 gap-6 xl:grid-cols-2">
        <N.SbTree
          v-model="selectedSkill"
          v-model:expanded="expanded"
          :items="skills"
          :get-key="(item: Skill) => item.name"
          aria-label="Skill tree"
          v-slot="{ flattenItems }"
        >
          <N.SbTreeItem
            v-for="item in flattenItems"
            :key="item._id"
            v-bind="item.bind"
            :has-children="item.hasChildren"
            >{{ item.value.name }}</N.SbTreeItem
          >
        </N.SbTree>
        <div class="space-y-4">
          <p class="text-sm text-fg-muted">
            Selected skill:
            <span class="font-medium text-primary">{{ selectedSkill?.name ?? 'None' }}</span>
          </p>
          <N.SbTree
            :items="skills"
            :get-key="(item: Skill) => item.name"
            disabled
            aria-label="Locked skills"
            v-slot="{ flattenItems }"
            ><N.SbTreeItem
              v-for="item in flattenItems"
              :key="item._id"
              v-bind="item.bind"
              :has-children="item.hasChildren"
              >{{ item.value.name }}</N.SbTreeItem
            ></N.SbTree
          >
        </div>
      </div>
    </section>

    <section id="scroll-area" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Dispatch feed</h3>
      <N.SbScrollArea
        type="always"
        class="h-48 max-w-xl rounded-md border border-line bg-canvas-subtle"
      >
        <N.SbScrollAreaViewport role="region" aria-label="Dispatch feed"
          ><ul class="min-w-160 divide-y divide-line">
            <li
              v-for="(job, index) in [...jobNames, ...jobNames]"
              :key="index"
              class="px-4 py-3 text-sm"
            >
              <span class="me-4 font-mono text-fg-subtle">{{
                String(index + 1).padStart(2, '0')
              }}</span>{{ job }} / Watson dispatch / awaiting a runner
            </li>
          </ul></N.SbScrollAreaViewport
        >
        <N.SbScrollAreaScrollbar><N.SbScrollAreaThumb /></N.SbScrollAreaScrollbar
        ><N.SbScrollAreaScrollbar orientation="horizontal"
          ><N.SbScrollAreaThumb /></N.SbScrollAreaScrollbar
        ><N.SbScrollAreaCorner />
      </N.SbScrollArea>
    </section>

    <section id="splitter" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Tactical workspace</h3>
      <div class="h-56 rounded-md border border-line">
        <N.SbSplitterGroup direction="horizontal"
          ><N.SbSplitterPanel :default-size="35" :min-size="20" class="bg-canvas-subtle p-4"
            >District intel</N.SbSplitterPanel
          ><N.SbSplitterResizeHandle /><N.SbSplitterPanel
            :default-size="65"
            :min-size="20"
            class="p-4"
            >Map and route planning. Focus the grip and use arrow keys to resize.</N.SbSplitterPanel
          ></N.SbSplitterGroup
        >
      </div>
      <div class="h-56 rounded-md border border-line">
        <N.SbSplitterGroup direction="vertical"
          ><N.SbSplitterPanel :default-size="50" :min-size="20" class="p-4"
            >Live dispatch</N.SbSplitterPanel
          ><N.SbSplitterResizeHandle label="Resize dispatch panels" /><N.SbSplitterPanel
            :default-size="50"
            :min-size="20"
            class="bg-canvas-subtle p-4"
            >Archived messages</N.SbSplitterPanel
          ></N.SbSplitterGroup
        >
      </div>
    </section>
  </div>
</template>
