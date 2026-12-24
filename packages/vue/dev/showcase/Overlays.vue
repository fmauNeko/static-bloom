<script setup lang="ts">
import { ref } from 'vue'
import type { AcceptableValue } from 'reka-ui'
import { Info } from '@lucide/vue'
import { SbButton } from '../../src/components/actions'
import * as O from '../../src/components/overlays'
const selectedCommand = ref('None')

const intents = ['primary', 'secondary', 'neutral', 'info', 'success', 'warning', 'danger'] as const
const sides = ['top', 'right', 'bottom', 'left'] as const
const positions = [
  'top-right',
  'top-left',
  'top-center',
  'bottom-right',
  'bottom-left',
  'bottom-center',
] as const
const dialogSizes = ['sm', 'md', 'lg'] as const

const jobOpen = ref(false)
const jobAccepted = ref('pending')
const lastAction = ref('none')
const hudVisible = ref(true)
const flavor = ref<AcceptableValue>('midnight')
const difficulty = ref<AcceptableValue>('hard')
const toasterPosition = ref<(typeof positions)[number]>('bottom-right')
const undoCount = ref(0)

const { toast, dismiss } = O.useToast()
</script>

<template>
  <div class="min-w-0 space-y-12">
    <h2>Overlays</h2>
    <section id="command-palette" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Command palette</h3>
      <O.SbCommandPalette
        trigger-label="Run command"
        :commands="[
          { value: 'terminal', label: 'Open terminal', keywords: ['shell'] },
          { value: 'settings', label: 'Open settings', keywords: ['preferences'] },
          { value: 'sync', label: 'Sync mirrors', disabled: true },
        ]"
        @select="selectedCommand = $event"
      />
      <output class="block text-sm text-fg-muted">Command: {{ selectedCommand }}</output>
    </section>
    <O.SbToaster :position="toasterPosition" />

    <section id="dialog" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Dialog</h3>
      <div class="flex flex-wrap items-center gap-2">
        <O.SbDialog v-model:open="jobOpen">
          <O.SbDialogTrigger as-child><SbButton>Job offer</SbButton></O.SbDialogTrigger>
          <O.SbDialogContent>
            <O.SbDialogHeader>
              <O.SbDialogTitle>Job offer: Heist at Konpeki Plaza</O.SbDialogTitle>
              <O.SbDialogDescription
                >Regina Jones needs a netrunner in Watson. Payout 12,000
                eddies.</O.SbDialogDescription
              >
            </O.SbDialogHeader>
            <O.SbDialogBody>
              <p class="text-fg-muted">
                Reach the 42nd floor, copy the shard and leave before security reboots. No
                cyberpsycho incidents.
              </p>
            </O.SbDialogBody>
            <O.SbDialogFooter>
              <O.SbDialogClose as-child
                ><SbButton variant="ghost" @click="jobAccepted = 'declined'"
                  >Decline</SbButton
                ></O.SbDialogClose
              >
              <O.SbDialogClose as-child
                ><SbButton @click="jobAccepted = 'accepted'">Accept job</SbButton></O.SbDialogClose
              >
            </O.SbDialogFooter>
          </O.SbDialogContent>
        </O.SbDialog>
        <O.SbDialog v-for="size in dialogSizes" :key="size">
          <O.SbDialogTrigger as-child
            ><SbButton variant="outline">Size {{ size }}</SbButton></O.SbDialogTrigger
          >
          <O.SbDialogContent :size="size">
            <O.SbDialogHeader>
              <O.SbDialogTitle>Dialog size {{ size }}</O.SbDialogTitle>
              <O.SbDialogDescription>The panel width follows the size prop.</O.SbDialogDescription>
            </O.SbDialogHeader>
            <O.SbDialogFooter
              ><O.SbDialogClose as-child
                ><SbButton>Close</SbButton></O.SbDialogClose
              ></O.SbDialogFooter
            >
          </O.SbDialogContent>
        </O.SbDialog>
        <span class="font-mono text-xs text-fg-subtle">job: {{ jobAccepted }}</span>
      </div>
    </section>

    <section id="alert-dialog" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Alert dialog</h3>
      <div class="flex flex-wrap items-center gap-2">
        <O.SbAlertDialog>
          <O.SbAlertDialogTrigger as-child
            ><SbButton intent="danger" variant="outline"
              >Delete save</SbButton
            ></O.SbAlertDialogTrigger
          >
          <O.SbAlertDialogContent intent="danger">
            <O.SbAlertDialogHeader>
              <O.SbAlertDialogTitle>Delete save slot 3?</O.SbAlertDialogTitle>
              <O.SbAlertDialogDescription
                >41 hours of progress are erased. This cannot be undone.</O.SbAlertDialogDescription
              >
            </O.SbAlertDialogHeader>
            <O.SbAlertDialogFooter>
              <O.SbAlertDialogCancel>Keep save</O.SbAlertDialogCancel>
              <O.SbAlertDialogAction intent="danger" @click="lastAction = 'save deleted'"
                >Delete</O.SbAlertDialogAction
              >
            </O.SbAlertDialogFooter>
          </O.SbAlertDialogContent>
        </O.SbAlertDialog>
        <O.SbAlertDialog>
          <O.SbAlertDialogTrigger as-child
            ><SbButton variant="outline">Overwrite loadout</SbButton></O.SbAlertDialogTrigger
          >
          <O.SbAlertDialogContent>
            <O.SbAlertDialogHeader>
              <O.SbAlertDialogTitle>Overwrite loadout?</O.SbAlertDialogTitle>
              <O.SbAlertDialogDescription
                >The current loadout is replaced by the selected one.</O.SbAlertDialogDescription
              >
            </O.SbAlertDialogHeader>
            <O.SbAlertDialogFooter>
              <O.SbAlertDialogCancel>Cancel</O.SbAlertDialogCancel>
              <O.SbAlertDialogAction @click="lastAction = 'loadout overwritten'"
                >Overwrite</O.SbAlertDialogAction
              >
            </O.SbAlertDialogFooter>
          </O.SbAlertDialogContent>
        </O.SbAlertDialog>
        <span class="font-mono text-xs text-fg-subtle">last: {{ lastAction }}</span>
      </div>
    </section>

    <section id="sheet" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Sheet</h3>
      <div class="flex flex-wrap items-center gap-2">
        <O.SbSheet v-for="side in sides" :key="side">
          <O.SbSheetTrigger as-child
            ><SbButton variant="outline">Sheet {{ side }}</SbButton></O.SbSheetTrigger
          >
          <O.SbSheetContent :side="side">
            <O.SbSheetHeader>
              <O.SbSheetTitle>Settings ({{ side }})</O.SbSheetTitle>
              <O.SbSheetDescription>Audio, video and controls.</O.SbSheetDescription>
            </O.SbSheetHeader>
            <O.SbSheetBody
              ><p class="text-fg-muted">
                Master volume, field of view and key bindings live here.
              </p></O.SbSheetBody
            >
            <O.SbSheetFooter
              ><O.SbSheetClose as-child><SbButton>Apply</SbButton></O.SbSheetClose></O.SbSheetFooter
            >
          </O.SbSheetContent>
        </O.SbSheet>
      </div>
    </section>

    <section id="drawer" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Drawer</h3>
      <div class="flex flex-wrap items-center gap-2">
        <O.SbDrawer>
          <O.SbDrawerTrigger as-child
            ><SbButton variant="outline">Open stash</SbButton></O.SbDrawerTrigger
          >
          <O.SbDrawerContent>
            <O.SbDrawerHandle />
            <O.SbDrawerHeader>
              <O.SbDrawerTitle>Stash</O.SbDrawerTitle>
              <O.SbDrawerDescription
                >12 of 40 slots used. Swipe down to dismiss.</O.SbDrawerDescription
              >
            </O.SbDrawerHeader>
            <O.SbDrawerFooter
              ><O.SbDrawerClose as-child
                ><SbButton>Done</SbButton></O.SbDrawerClose
              ></O.SbDrawerFooter
            >
          </O.SbDrawerContent>
        </O.SbDrawer>
      </div>
    </section>

    <section id="popover" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Popover</h3>
      <div class="flex flex-wrap items-center gap-2">
        <O.SbPopover>
          <O.SbPopoverTrigger as-child
            ><SbButton variant="outline">Netrunner build</SbButton></O.SbPopoverTrigger
          >
          <O.SbPopoverContent aria-label="Netrunner build" class="space-y-2">
            <p class="font-display font-semibold">Netrunner</p>
            <p class="text-sm text-fg-muted">Intelligence 18, Technical 12. Quickhacks tier 3.</p>
            <O.SbPopoverClose as-child><SbButton size="sm">Done</SbButton></O.SbPopoverClose>
          </O.SbPopoverContent>
        </O.SbPopover>
        <O.SbPopover>
          <O.SbPopoverAnchor as-child
            ><span class="rounded-md border border-line px-3 py-2 text-sm text-fg-muted"
              >Anchor element</span
            ></O.SbPopoverAnchor
          >
          <O.SbPopoverTrigger as-child
            ><SbButton variant="ghost">Open at anchor</SbButton></O.SbPopoverTrigger
          >
          <O.SbPopoverContent side="top" aria-label="Anchored popover"
            >Positioned against the anchor, not the trigger.</O.SbPopoverContent
          >
        </O.SbPopover>
      </div>
    </section>

    <section id="tooltip" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Tooltip</h3>
      <div class="flex flex-wrap items-center gap-2">
        <O.SbTooltip>
          <O.SbTooltipTrigger as-child
            ><SbButton variant="outline">Scan</SbButton></O.SbTooltipTrigger
          >
          <O.SbTooltipContent>Scan target (Q)</O.SbTooltipContent>
        </O.SbTooltip>
        <O.SbTooltip>
          <O.SbTooltipTrigger as-child
            ><SbButton variant="outline" icon aria-label="Info"
              ><Info aria-hidden="true" /></SbButton
          ></O.SbTooltipTrigger>
          <O.SbTooltipContent side="bottom">Icon button with a tooltip</O.SbTooltipContent>
        </O.SbTooltip>
      </div>
    </section>

    <section id="hover-card" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Hover card</h3>
      <O.SbHoverCard>
        <O.SbHoverCardTrigger href="#hover-card" class="text-primary underline underline-offset-4"
          >Mantis blades</O.SbHoverCardTrigger
        >
        <O.SbHoverCardContent class="space-y-1">
          <p class="font-display font-semibold">Mantis blades</p>
          <p class="text-sm text-fg-muted">Arm cyberware, tier 5. 3,200 eddies.</p>
        </O.SbHoverCardContent>
      </O.SbHoverCard>
    </section>

    <section id="dropdown-menu" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Dropdown menu</h3>
      <div class="flex flex-wrap items-center gap-2">
        <O.SbDropdownMenu>
          <O.SbDropdownMenuTrigger as-child
            ><SbButton variant="outline">Job actions</SbButton></O.SbDropdownMenuTrigger
          >
          <O.SbDropdownMenuContent>
            <O.SbDropdownMenuLabel>Job</O.SbDropdownMenuLabel>
            <O.SbDropdownMenuGroup>
              <O.SbDropdownMenuItem @select="lastAction = 'accept'"
                >Accept<O.SbDropdownMenuShortcut
                  >Enter</O.SbDropdownMenuShortcut
                ></O.SbDropdownMenuItem
              >
              <O.SbDropdownMenuItem @select="lastAction = 'track'"
                >Track on map</O.SbDropdownMenuItem
              >
              <O.SbDropdownMenuItem disabled>Hack terminal</O.SbDropdownMenuItem>
              <O.SbDropdownMenuSub>
                <O.SbDropdownMenuSubTrigger>Share with</O.SbDropdownMenuSubTrigger>
                <O.SbDropdownMenuSubContent>
                  <O.SbDropdownMenuItem @select="lastAction = 'shared with Judy'"
                    >Judy</O.SbDropdownMenuItem
                  >
                  <O.SbDropdownMenuItem @select="lastAction = 'shared with Panam'"
                    >Panam</O.SbDropdownMenuItem
                  >
                </O.SbDropdownMenuSubContent>
              </O.SbDropdownMenuSub>
            </O.SbDropdownMenuGroup>
            <O.SbDropdownMenuSeparator />
            <O.SbDropdownMenuCheckboxItem v-model="hudVisible"
              >Show HUD markers</O.SbDropdownMenuCheckboxItem
            >
            <O.SbDropdownMenuSeparator />
            <O.SbDropdownMenuLabel>Difficulty</O.SbDropdownMenuLabel>
            <O.SbDropdownMenuRadioGroup v-model="difficulty">
              <O.SbDropdownMenuRadioItem value="easy">Easy</O.SbDropdownMenuRadioItem>
              <O.SbDropdownMenuRadioItem value="hard">Hard</O.SbDropdownMenuRadioItem>
            </O.SbDropdownMenuRadioGroup>
            <O.SbDropdownMenuSeparator />
            <O.SbDropdownMenuItem intent="danger" @select="lastAction = 'abandon'"
              >Abandon</O.SbDropdownMenuItem
            >
          </O.SbDropdownMenuContent>
        </O.SbDropdownMenu>
        <span class="font-mono text-xs text-fg-subtle"
          >last: {{ lastAction }} | HUD: {{ hudVisible }} | difficulty: {{ difficulty }}</span
        >
      </div>
    </section>

    <section id="context-menu" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Context menu</h3>
      <O.SbContextMenu>
        <O.SbContextMenuTrigger
          class="flex h-32 w-full max-w-md items-center justify-center rounded-lg border border-dashed border-line-strong text-sm text-fg-muted"
        >
          Right-click this inventory slot
        </O.SbContextMenuTrigger>
        <O.SbContextMenuContent>
          <O.SbContextMenuLabel>Mantis blades</O.SbContextMenuLabel>
          <O.SbContextMenuItem @select="lastAction = 'equip'"
            >Equip<O.SbContextMenuShortcut>E</O.SbContextMenuShortcut></O.SbContextMenuItem
          >
          <O.SbContextMenuItem @select="lastAction = 'inspect'">Inspect</O.SbContextMenuItem>
          <O.SbContextMenuSub>
            <O.SbContextMenuSubTrigger>Move to</O.SbContextMenuSubTrigger>
            <O.SbContextMenuSubContent>
              <O.SbContextMenuItem @select="lastAction = 'moved to stash'"
                >Stash</O.SbContextMenuItem
              >
              <O.SbContextMenuItem @select="lastAction = 'moved to vehicle'"
                >Vehicle</O.SbContextMenuItem
              >
            </O.SbContextMenuSubContent>
          </O.SbContextMenuSub>
          <O.SbContextMenuSeparator />
          <O.SbContextMenuCheckboxItem v-model="hudVisible">Favorite</O.SbContextMenuCheckboxItem>
          <O.SbContextMenuSeparator />
          <O.SbContextMenuItem intent="danger" @select="lastAction = 'dropped'"
            >Drop</O.SbContextMenuItem
          >
        </O.SbContextMenuContent>
      </O.SbContextMenu>
    </section>

    <section id="menubar" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Menubar</h3>
      <O.SbMenubar>
        <O.SbMenubarMenu value="file">
          <O.SbMenubarTrigger>File</O.SbMenubarTrigger>
          <O.SbMenubarContent>
            <O.SbMenubarItem @select="lastAction = 'new loadout'"
              >New loadout<O.SbMenubarShortcut>Ctrl+N</O.SbMenubarShortcut></O.SbMenubarItem
            >
            <O.SbMenubarItem @select="lastAction = 'open loadout'">Open loadout</O.SbMenubarItem>
            <O.SbMenubarSub>
              <O.SbMenubarSubTrigger>Recent</O.SbMenubarSubTrigger>
              <O.SbMenubarSubContent>
                <O.SbMenubarItem @select="lastAction = 'netrunner'">Netrunner</O.SbMenubarItem>
                <O.SbMenubarItem @select="lastAction = 'solo'">Solo</O.SbMenubarItem>
              </O.SbMenubarSubContent>
            </O.SbMenubarSub>
            <O.SbMenubarSeparator />
            <O.SbMenubarItem @select="lastAction = 'quit'">Quit</O.SbMenubarItem>
          </O.SbMenubarContent>
        </O.SbMenubarMenu>
        <O.SbMenubarMenu value="settings">
          <O.SbMenubarTrigger>Settings</O.SbMenubarTrigger>
          <O.SbMenubarContent>
            <O.SbMenubarCheckboxItem v-model="hudVisible">Show HUD</O.SbMenubarCheckboxItem>
            <O.SbMenubarSeparator />
            <O.SbMenubarLabel>Flavor</O.SbMenubarLabel>
            <O.SbMenubarRadioGroup v-model="flavor">
              <O.SbMenubarRadioItem value="midnight">Midnight</O.SbMenubarRadioItem>
              <O.SbMenubarRadioItem value="daybreak">Daybreak</O.SbMenubarRadioItem>
              <O.SbMenubarRadioItem value="blackout">Blackout</O.SbMenubarRadioItem>
            </O.SbMenubarRadioGroup>
          </O.SbMenubarContent>
        </O.SbMenubarMenu>
        <O.SbMenubarMenu value="help">
          <O.SbMenubarTrigger>Help</O.SbMenubarTrigger>
          <O.SbMenubarContent>
            <O.SbMenubarItem @select="lastAction = 'controls'">Controls</O.SbMenubarItem>
            <O.SbMenubarItem disabled>Report a bug</O.SbMenubarItem>
          </O.SbMenubarContent>
        </O.SbMenubarMenu>
      </O.SbMenubar>
      <span class="font-mono text-xs text-fg-subtle">flavor: {{ flavor }}</span>
    </section>

    <section id="toast" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Toast</h3>
      <div class="flex flex-wrap items-center gap-2">
        <SbButton
          v-for="intent in intents"
          :key="intent"
          :intent="intent"
          variant="outline"
          @click="
            toast({ title: `${intent} toast`, description: 'Notification body text.', intent })
          "
        >
          {{ intent }}
        </SbButton>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <SbButton
          @click="
            toast({
              title: 'Item sold',
              description: 'Mantis blades for 3,200 eddies.',
              intent: 'success',
              action: { label: 'Undo', onClick: () => undoCount++ },
            })
          "
          >With action</SbButton
        >
        <SbButton
          variant="outline"
          @click="
            toast({
              title: 'Sticky toast',
              description: 'Stays until dismissed.',
              intent: 'info',
              duration: 0,
            })
          "
          >No timeout</SbButton
        >
        <SbButton variant="ghost" @click="dismiss()">Dismiss all</SbButton>
        <span class="font-mono text-xs text-fg-subtle">undo pressed: {{ undoCount }}</span>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <SbButton
          v-for="position in positions"
          :key="position"
          size="sm"
          :variant="toasterPosition === position ? 'solid' : 'outline'"
          @click="toasterPosition = position"
        >
          {{ position }}
        </SbButton>
      </div>
    </section>
  </div>
</template>
