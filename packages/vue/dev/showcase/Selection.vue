<script setup lang="ts">
import { computed, ref } from 'vue'
import type { AcceptableValue } from 'reka-ui'
import {
  SbSelect,
  SbSelectTrigger,
  SbSelectValue,
  SbSelectContent,
  SbSelectItem,
  SbSelectGroup,
  SbSelectLabel,
  SbSelectSeparator,
  SbCombobox,
  SbComboboxAnchor,
  SbComboboxInput,
  SbComboboxTrigger,
  SbComboboxCancel,
  SbComboboxContent,
  SbComboboxItem,
  SbComboboxGroup,
  SbComboboxLabel,
  SbComboboxSeparator,
  SbComboboxEmpty,
  SbAutocomplete,
  SbAutocompleteAnchor,
  SbAutocompleteInput,
  SbAutocompleteTrigger,
  SbAutocompleteCancel,
  SbAutocompleteContent,
  SbAutocompleteItem,
  SbAutocompleteGroup,
  SbAutocompleteLabel,
  SbAutocompleteSeparator,
  SbAutocompleteEmpty,
  SbListbox,
  SbListboxContent,
  SbListboxItem,
  SbListboxGroup,
  SbListboxGroupLabel,
  SbListboxFilter,
} from '../../src/components/selection'

const sizes = ['sm', 'md', 'lg'] as const
const districts = ['Watson', 'Westbrook', 'Heywood', 'Santo Domingo', 'Pacifica'] as const
const contacts = ['Judy Alvarez', 'Panam Palmer', 'Viktor Vektor'] as const
const mods = ['Optical scope', 'Silencer', 'Extended magazine', 'Smart link'] as const
const district = ref<AcceptableValue>('Watson')
const contact = ref<AcceptableValue>(null)
const crew = ref<AcceptableValue | AcceptableValue[]>(['Judy Alvarez'])
const destination = ref('')
const selectedMods = ref<AcceptableValue | AcceptableValue[]>(['Optical scope'])
const filter = ref('')
const filteredMods = computed(() =>
  mods.filter((mod) => mod.toLowerCase().includes(filter.value.toLowerCase())),
)
</script>

<template>
  <div class="min-w-0 space-y-10">
    <h2>Selection</h2>
    <section id="select" class="scroll-mt-32 space-y-4">
      <h3 class="font-display text-2xl font-semibold">Spawn district</h3>
      <div class="grid min-w-0 gap-6 xl:grid-cols-3">
        <div v-for="size in sizes" :key="size" class="min-w-0 space-y-2">
          <label :for="`spawn-${size}`" class="text-sm font-medium"
            >District <span class="text-fg-subtle">{{ size }}</span></label
          >
          <SbSelect v-model="district">
            <SbSelectTrigger :id="`spawn-${size}`" :size="size"
              ><SbSelectValue placeholder="Choose district"
            /></SbSelectTrigger>
            <SbSelectContent
              :position="size === 'lg' ? 'item-aligned' : 'popper'"
              :aria-label="`Spawn districts ${size}`"
            >
              <SbSelectGroup
                ><SbSelectLabel>Night City</SbSelectLabel>
                <SbSelectItem v-for="item in districts" :key="item" :value="item">{{
                  item
                }}</SbSelectItem>
                <SbSelectItem value="City Center" disabled>City Center (restricted)</SbSelectItem>
              </SbSelectGroup>
              <SbSelectSeparator />
              <SbSelectGroup
                ><SbSelectLabel>Outside the city</SbSelectLabel
                ><SbSelectItem value="Badlands">Badlands</SbSelectItem></SbSelectGroup
              >
            </SbSelectContent>
          </SbSelect>
        </div>
      </div>
      <div class="grid min-w-0 gap-6 xl:grid-cols-3">
        <div class="space-y-2">
          <p class="text-sm font-medium">Unavailable</p>
          <SbSelect disabled default-value="Watson"
            ><SbSelectTrigger aria-label="Unavailable district"><SbSelectValue /></SbSelectTrigger
            ><SbSelectContent
              ><SbSelectItem value="Watson">Watson</SbSelectItem></SbSelectContent
            ></SbSelect
          >
        </div>
        <div class="space-y-2">
          <p class="text-sm font-medium">Required</p>
          <SbSelect
            ><SbSelectTrigger
              invalid
              aria-label="Required district"
              aria-describedby="district-error"
              ><SbSelectValue placeholder="Choose district" /></SbSelectTrigger
            ><SbSelectContent
              ><SbSelectItem value="Watson">Watson</SbSelectItem></SbSelectContent
            ></SbSelect
          >
          <p id="district-error" class="text-xs text-danger">Choose a spawn district.</p>
        </div>
        <div class="space-y-2">
          <p class="text-sm font-medium">Loading districts</p>
          <SbSelect disabled
            ><SbSelectTrigger aria-label="Loading districts" aria-busy="true"
              ><SbSelectValue placeholder="Fetching districts..." /></SbSelectTrigger
          ></SbSelect>
        </div>
      </div>
      <p class="text-sm text-fg-muted">
        Spawn location: {{ district }}. Large uses item-aligned positioning; small and medium use
        popper positioning.
      </p>
    </section>

    <section id="combobox" class="scroll-mt-32 space-y-4">
      <h3 class="font-display text-2xl font-semibold">Contact search</h3>
      <div class="grid min-w-0 gap-6 xl:grid-cols-3">
        <div v-for="size in sizes" :key="size" class="min-w-0 space-y-2">
          <label :for="`contact-${size}`" class="text-sm font-medium"
            >Contact <span class="text-fg-subtle">{{ size }}</span></label
          >
          <SbCombobox v-model="contact">
            <SbComboboxAnchor
              ><SbComboboxInput
                :id="`contact-${size}`"
                :size="size"
                placeholder="Search contacts" /><SbComboboxCancel
                label="Clear contact" /><SbComboboxTrigger label="Show contacts"
            /></SbComboboxAnchor>
            <SbComboboxContent :aria-label="`Contacts ${size}`">
              <SbComboboxGroup
                ><SbComboboxLabel>Available</SbComboboxLabel
                ><SbComboboxItem v-for="person in contacts" :key="person" :value="person">{{
                  person
                }}</SbComboboxItem></SbComboboxGroup
              >
              <SbComboboxSeparator /><SbComboboxGroup
                ><SbComboboxLabel>Offline</SbComboboxLabel
                ><SbComboboxItem value="Rogue Amendiares" disabled
                  >Rogue Amendiares</SbComboboxItem
                ></SbComboboxGroup
              >
              <SbComboboxEmpty>No matching contacts.</SbComboboxEmpty>
            </SbComboboxContent>
          </SbCombobox>
        </div>
        <div class="space-y-2">
          <label for="crew-search" class="text-sm font-medium">Crew (multiple)</label>
          <SbCombobox v-model="crew" multiple>
            <SbComboboxAnchor
              ><SbComboboxInput id="crew-search" placeholder="Add crew members" /><SbComboboxCancel
                label="Clear crew" /><SbComboboxTrigger label="Show crew"
            /></SbComboboxAnchor>
            <SbComboboxContent aria-label="Crew contacts"
              ><SbComboboxItem v-for="person in contacts" :key="person" :value="person">{{
                person
              }}</SbComboboxItem
              ><SbComboboxEmpty>No matching contacts.</SbComboboxEmpty></SbComboboxContent
            >
          </SbCombobox>
          <p class="text-xs text-fg-muted">
            Crew: {{ Array.isArray(crew) ? crew.join(', ') || 'None' : crew }}
          </p>
        </div>
        <div class="space-y-2">
          <p class="text-sm font-medium">Disabled</p>
          <SbCombobox disabled
            ><SbComboboxAnchor
              ><SbComboboxInput
                aria-label="Disabled contact"
                placeholder="Contacts unavailable" /><SbComboboxCancel /><SbComboboxTrigger /></SbComboboxAnchor
          ></SbCombobox>
        </div>
        <div class="space-y-2">
          <p class="text-sm font-medium">Invalid</p>
          <SbCombobox
            ><SbComboboxAnchor
              ><SbComboboxInput
                invalid
                aria-label="Invalid contact"
                aria-describedby="contact-error"
                placeholder="Search contacts" /><SbComboboxTrigger /></SbComboboxAnchor
            ><SbComboboxContent
              ><SbComboboxItem value="Judy Alvarez">Judy Alvarez</SbComboboxItem></SbComboboxContent
            ></SbCombobox
          >
          <p id="contact-error" class="text-xs text-danger">Choose an available contact.</p>
        </div>
      </div>
    </section>

    <section id="autocomplete" class="scroll-mt-32 space-y-4">
      <h3 class="font-display text-2xl font-semibold">Route destination</h3>
      <p class="max-w-prose text-sm text-fg-muted">
        Choose a suggestion or keep a custom destination. Typed text is the model value.
      </p>
      <div class="grid min-w-0 gap-6 xl:grid-cols-3">
        <div v-for="size in sizes" :key="size" class="min-w-0 space-y-2">
          <label :for="`destination-${size}`" class="text-sm font-medium"
            >Destination <span class="text-fg-subtle">{{ size }}</span></label
          >
          <SbAutocomplete v-model="destination">
            <SbAutocompleteAnchor
              ><SbAutocompleteInput
                :id="`destination-${size}`"
                :size="size"
                placeholder="Enter destination" /><SbAutocompleteCancel
                label="Clear destination" /><SbAutocompleteTrigger label="Show destinations"
            /></SbAutocompleteAnchor>
            <SbAutocompleteContent :aria-label="`Destinations ${size}`">
              <SbAutocompleteGroup
                ><SbAutocompleteLabel>Districts</SbAutocompleteLabel
                ><SbAutocompleteItem v-for="item in districts" :key="item" :value="item">{{
                  item
                }}</SbAutocompleteItem></SbAutocompleteGroup
              >
              <SbAutocompleteSeparator /><SbAutocompleteGroup
                ><SbAutocompleteLabel>Restricted</SbAutocompleteLabel
                ><SbAutocompleteItem value="Arasaka Tower" disabled
                  >Arasaka Tower</SbAutocompleteItem
                ></SbAutocompleteGroup
              >
              <SbAutocompleteEmpty
                >No suggestions. Your custom destination is kept.</SbAutocompleteEmpty
              >
            </SbAutocompleteContent>
          </SbAutocomplete>
        </div>
        <div class="space-y-2">
          <p class="text-sm font-medium">Disabled</p>
          <SbAutocomplete disabled
            ><SbAutocompleteAnchor
              ><SbAutocompleteInput
                aria-label="Disabled destination"
                placeholder="Navigation unavailable" /><SbAutocompleteCancel /><SbAutocompleteTrigger /></SbAutocompleteAnchor
          ></SbAutocomplete>
        </div>
        <div class="space-y-2">
          <p class="text-sm font-medium">Invalid</p>
          <SbAutocomplete
            ><SbAutocompleteAnchor
              ><SbAutocompleteInput
                invalid
                aria-label="Invalid destination"
                placeholder="Enter destination" /><SbAutocompleteTrigger /></SbAutocompleteAnchor
            ><SbAutocompleteContent
              ><SbAutocompleteItem value="Watson">Watson</SbAutocompleteItem></SbAutocompleteContent
            ></SbAutocomplete
          >
        </div>
        <div class="space-y-2">
          <p class="text-sm font-medium">Empty directory</p>
          <SbAutocomplete
            ><SbAutocompleteAnchor
              ><SbAutocompleteInput
                aria-label="Empty directory"
                placeholder="Search cached destinations" /><SbAutocompleteTrigger /></SbAutocompleteAnchor
            ><SbAutocompleteContent aria-label="Cached destinations"
              ><SbAutocompleteEmpty
                >No cached destinations available.</SbAutocompleteEmpty
              ></SbAutocompleteContent
            ></SbAutocomplete
          >
        </div>
      </div>
    </section>

    <section id="listbox" class="scroll-mt-32 space-y-4">
      <h3 class="font-display text-2xl font-semibold">Weapon mods</h3>
      <div class="grid min-w-0 gap-6 xl:grid-cols-3">
        <div class="min-w-0 space-y-2">
          <p class="text-sm font-medium">Attachments (multiple)</p>
          <SbListbox v-model="selectedMods" multiple>
            <SbListboxFilter
              v-model="filter"
              aria-label="Filter weapon mods"
              placeholder="Filter mods"
            />
            <SbListboxContent aria-label="Weapon mods">
              <SbListboxGroup
                ><SbListboxGroupLabel>Available mods</SbListboxGroupLabel
                ><SbListboxItem v-for="mod in filteredMods" :key="mod" :value="mod">{{
                  mod
                }}</SbListboxItem></SbListboxGroup
              >
              <SbListboxItem value="Prototype barrel" disabled
                >Prototype barrel (locked)</SbListboxItem
              >
            </SbListboxContent>
            <p v-if="filteredMods.length === 0" role="status" class="text-sm text-fg-muted">
              No available mods match.
            </p>
          </SbListbox>
          <p class="text-xs text-fg-muted">
            Equipped:
            {{ Array.isArray(selectedMods) ? selectedMods.join(', ') || 'None' : selectedMods }}
          </p>
        </div>
        <div v-for="size in ['sm', 'lg'] as const" :key="size" class="min-w-0 space-y-2">
          <p class="text-sm font-medium">Scope (single, {{ size }} filter)</p>
          <SbListbox default-value="Optical scope">
            <SbListboxFilter
              :size="size"
              :aria-label="`Scope filter ${size}`"
              placeholder="Jump to a scope"
            />
            <SbListboxContent :aria-label="`Scopes ${size}`"
              ><SbListboxGroup
                ><SbListboxGroupLabel>Optics</SbListboxGroupLabel
                ><SbListboxItem value="Optical scope">Optical scope</SbListboxItem
                ><SbListboxItem value="Reflex sight">Reflex sight</SbListboxItem></SbListboxGroup
              ></SbListboxContent
            >
          </SbListbox>
        </div>
        <div class="min-w-0 space-y-2">
          <p class="text-sm font-medium">Disabled loadout</p>
          <SbListbox disabled
            ><SbListboxFilter
              aria-label="Disabled mod filter"
              placeholder="Loadout locked"
            /><SbListboxContent aria-label="Locked mods"
              ><SbListboxItem value="Silencer">Silencer</SbListboxItem></SbListboxContent
            ></SbListbox
          >
        </div>
        <div class="min-w-0 space-y-2">
          <p class="text-sm font-medium">Invalid loadout</p>
          <SbListbox
            ><SbListboxFilter
              invalid
              aria-label="Invalid mod filter"
              placeholder="Choose a compatible mod"
            /><SbListboxContent aria-label="Compatible mods"
              ><SbListboxItem value="Smart link">Smart link</SbListboxItem></SbListboxContent
            ></SbListbox
          >
        </div>
      </div>
    </section>
  </div>
</template>
