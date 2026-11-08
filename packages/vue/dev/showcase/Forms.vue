<script setup lang="ts">
import { ref } from 'vue'
import { Search, AtSign } from '@lucide/vue'
import {
  SbLabel,
  SbInput,
  SbInputGroup,
  SbInputGroupAddon,
  SbTextarea,
  SbField,
  SbFieldLabel,
  SbFieldDescription,
  SbFieldError,
  SbForm,
  SbCheckbox,
  SbCheckboxGroup,
  SbRadioGroup,
  SbRadioGroupItem,
  SbSwitch,
  SbSlider,
  SbNumberField,
  SbNumberFieldInput,
  SbNumberFieldIncrement,
  SbNumberFieldDecrement,
  SbPinInput,
  SbPinInputInput,
  SbTagsInput,
  SbTagsInputItem,
  SbTagsInputItemText,
  SbTagsInputItemDelete,
  SbTagsInputInput,
  SbTagsInputClear,
  SbEditable,
  SbEditableArea,
  SbEditablePreview,
  SbEditableInput,
  SbEditableEditTrigger,
  SbEditableSubmitTrigger,
  SbEditableCancelTrigger,
  SbTagGroup,
  SbTagGroupItem,
  SbTagGroupItemText,
  SbTagGroupItemDelete,
} from '../../src/components/forms'
const sizes = ['sm', 'md', 'lg'] as const
const intents = ['primary', 'secondary', 'success', 'danger'] as const
const alias = ref<string | number>('Nyx')
const history = ref<string | number>('A courier from Watson. Knows the back roads out of the city.')
const origin = ref('nomad')
const body = ref<number | undefined>(5)
const voice = ref(true)
const accepted = ref<boolean | 'indeterminate'>(false)
const skills = ref(['Driving', 'Engineering'])
const tags = ref(['Watson', 'Heywood', 'Westbrook'])
const selectedDistricts = ref(['Watson'])
const pin = ref<string[]>([])
const volume = ref<number[] | undefined>([65])
const submitted = ref(false)
function removeDistricts(values: unknown[]) {
  tags.value = tags.value.filter((value) => !values.includes(value))
}
</script>

<template>
  <div class="min-w-0 space-y-12">
    <h2>Forms</h2>
    <section id="form" class="space-y-5">
      <h3 class="font-display text-2xl font-semibold">OPEN//77 character creation</h3>
      <SbForm class="max-w-3xl" @form-submit="submitted = true">
        <div class="grid min-w-0 gap-6 sm:grid-cols-2">
          <SbField name="alias" required>
            <SbFieldLabel>Street name</SbFieldLabel>
            <SbInput v-model="alias" autocomplete="nickname" placeholder="Choose your alias"
              ><template #leading><AtSign aria-hidden="true" /></template
            ></SbInput>
            <SbFieldDescription>Your public name in Night City.</SbFieldDescription>
            <SbFieldError />
          </SbField>
          <div class="space-y-2">
            <SbLabel for="character-body">Body</SbLabel>
            <SbNumberField id="character-body" v-model="body" label="Body" :min="3" :max="20" />
          </div>
          <div class="space-y-3 sm:col-span-2">
            <SbLabel id="origin-label">Life path</SbLabel>
            <SbRadioGroup v-model="origin" aria-labelledby="origin-label" orientation="horizontal">
              <SbRadioGroupItem value="nomad">Nomad</SbRadioGroupItem>
              <SbRadioGroupItem value="streetkid">Streetkid</SbRadioGroupItem>
              <SbRadioGroupItem value="corpo">Corpo</SbRadioGroupItem>
            </SbRadioGroup>
          </div>
          <SbField name="history" class="sm:col-span-2">
            <SbFieldLabel>Background</SbFieldLabel>
            <SbTextarea v-model="history" auto-resize />
          </SbField>
          <div class="space-y-2 sm:col-span-2">
            <SbLabel for="character-skills">Skills</SbLabel>
            <SbTagsInput id="character-skills" v-model="skills">
              <SbTagsInputItem v-for="skill in skills" :key="skill" :value="skill"
                ><SbTagsInputItemText /><SbTagsInputItemDelete :label="`Remove ${skill}`"
              /></SbTagsInputItem>
              <SbTagsInputInput placeholder="Add a skill, then Enter" /><SbTagsInputClear />
            </SbTagsInput>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-6">
          <label class="inline-flex min-h-8 cursor-pointer items-center gap-2.5 text-sm"
            ><SbSwitch v-model="voice" aria-label="Proximity voice" />Proximity voice</label
          >
          <label class="inline-flex min-h-8 cursor-pointer items-center gap-2.5 text-sm"
            ><SbCheckbox v-model="accepted" aria-label="Accept server rules" />I accept the server
            rules</label
          >
        </div>
        <button
          type="submit"
          class="h-10 justify-self-start rounded-md bg-primary px-5 text-sm font-semibold text-on-primary hover:glow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
        >
          Create character
        </button>
        <p v-if="submitted" role="status" class="text-sm text-success">
          Character {{ alias }} created. Life path: {{ origin }}.
        </p>
      </SbForm>
    </section>

    <section id="input" class="space-y-5">
      <h3 class="font-display text-2xl font-semibold">Label and input</h3>
      <div class="grid min-w-0 gap-6 sm:grid-cols-3">
        <div v-for="size in sizes" :key="size" class="space-y-2">
          <SbLabel :for="`input-${size}`">{{ size }} input</SbLabel
          ><SbInput :id="`input-${size}`" :size="size" :placeholder="`${size} placeholder`" />
        </div>
        <SbField invalid
          ><SbFieldLabel>Invalid alias</SbFieldLabel
          ><SbInput default-value="Taken" /><SbFieldDescription>Choose a name.</SbFieldDescription
          ><SbFieldError>Alias is already in use.</SbFieldError></SbField
        >
        <SbField disabled
          ><SbFieldLabel>Disabled</SbFieldLabel
          ><SbInput default-value="Locked" /><SbFieldDescription
            >Locked by the server.</SbFieldDescription
          ></SbField
        >
        <SbField
          ><SbFieldLabel>Read only</SbFieldLabel><SbInput readonly default-value="NC-77-0042"
        /></SbField>
        <SbField
          ><SbFieldLabel>Search</SbFieldLabel
          ><SbInput type="search" placeholder="Search jobs"
            ><template #leading><Search aria-hidden="true" /></template
            ><template #trailing>/</template></SbInput
          ></SbField
        >
        <SbField
          ><SbFieldLabel>Email</SbFieldLabel><SbInput type="email" placeholder="courier@night.city"
        /></SbField>
        <SbField
          ><SbFieldLabel>Password</SbFieldLabel
          ><SbInput type="password" autocomplete="new-password" default-value="courier77"
        /></SbField>
        <SbField
          ><SbFieldLabel>Number</SbFieldLabel><SbInput type="number" default-value="77"
        /></SbField>
        <SbField
          ><SbFieldLabel>Telephone</SbFieldLabel><SbInput type="tel" placeholder="555-0177"
        /></SbField>
        <SbField
          ><SbFieldLabel>URL</SbFieldLabel><SbInput type="url" placeholder="https://open2077.net"
        /></SbField>
      </div>
    </section>

    <section id="input-group" class="space-y-5">
      <h3 class="font-display text-2xl font-semibold">Input groups</h3>
      <div class="grid min-w-0 gap-6 sm:grid-cols-3">
        <div v-for="size in sizes" :key="size" class="space-y-2">
          <SbLabel :for="`balance-${size}`">Balance {{ size }}</SbLabel
          ><SbInputGroup :size="size"
            ><SbInputGroupAddon>EDS</SbInputGroupAddon
            ><SbInput :id="`balance-${size}`" :size="size" default-value="1250" /><SbInputGroupAddon
              >.00</SbInputGroupAddon
            ></SbInputGroup
          >
        </div>
      </div>
    </section>

    <section id="textarea" class="space-y-5">
      <h3 class="font-display text-2xl font-semibold">Textarea</h3>
      <div class="grid min-w-0 gap-6 sm:grid-cols-3">
        <SbField v-for="size in sizes" :key="size"
          ><SbFieldLabel>Notes {{ size }}</SbFieldLabel
          ><SbTextarea :size="size" placeholder="Leave a note for the fixer" /></SbField
        ><SbField invalid
          ><SbFieldLabel>Invalid</SbFieldLabel><SbTextarea default-value="Too short" /><SbFieldError
            >Add more detail.</SbFieldError
          ></SbField
        ><SbField disabled
          ><SbFieldLabel>Disabled</SbFieldLabel
          ><SbTextarea default-value="Archived transmission" /></SbField
        ><SbField
          ><SbFieldLabel>Auto resize</SbFieldLabel
          ><SbTextarea auto-resize placeholder="Grows as you type"
        /></SbField>
      </div>
    </section>

    <section id="checkbox" class="space-y-5">
      <h3 class="font-display text-2xl font-semibold">Checkbox and checkbox group</h3>
      <div class="flex flex-wrap items-center gap-6">
        <label
          v-for="size in sizes"
          :key="size"
          class="inline-flex min-h-8 items-center gap-2.5 text-sm"
          ><SbCheckbox :size="size" :default-value="true" :aria-label="`${size} checkbox`" />{{
            size
          }}</label
        ><label
          v-for="intent in intents"
          :key="intent"
          class="inline-flex min-h-8 items-center gap-2.5 text-sm"
          ><SbCheckbox
            :intent="intent"
            :default-value="true"
            :aria-label="`${intent} checkbox`"
          />{{ intent }}</label
        >
      </div>
      <div class="flex flex-wrap items-center gap-6">
        <label class="inline-flex min-h-8 items-center gap-2.5 text-sm"
          ><SbCheckbox
            default-value="indeterminate"
            aria-label="Indeterminate"
          />Indeterminate</label
        ><label class="inline-flex min-h-8 items-center gap-2.5 text-sm"
          ><SbCheckbox invalid aria-label="Invalid checkbox" />Invalid</label
        ><label class="inline-flex min-h-8 items-center gap-2.5 text-sm"
          ><SbCheckbox disabled aria-label="Disabled checkbox" />Disabled</label
        ><label class="inline-flex min-h-8 items-center gap-2.5 text-sm"
          ><SbCheckbox
            disabled
            :default-value="true"
            aria-label="Disabled checked checkbox"
          />Disabled checked</label
        >
      </div>
      <SbCheckboxGroup
        :default-value="['tech']"
        orientation="horizontal"
        aria-label="Starting equipment"
        ><label class="inline-flex min-h-8 items-center gap-2.5 text-sm"
          ><SbCheckbox value="tech" aria-label="Toolkit" />Toolkit</label
        ><label class="inline-flex min-h-8 items-center gap-2.5 text-sm"
          ><SbCheckbox value="med" aria-label="Medkit" />Medkit</label
        ></SbCheckboxGroup
      >
    </section>

    <section id="radio-group" class="space-y-5">
      <h3 class="font-display text-2xl font-semibold">Radio group</h3>
      <div class="grid gap-6 sm:grid-cols-3">
        <SbRadioGroup
          v-for="size in sizes"
          :key="size"
          default-value="watson"
          :aria-label="`${size} district`"
          ><SbRadioGroupItem value="watson" :size="size">Watson {{ size }}</SbRadioGroupItem
          ><SbRadioGroupItem value="heywood" :size="size">Heywood</SbRadioGroupItem
          ><SbRadioGroupItem value="locked" :size="size" disabled
            >Locked</SbRadioGroupItem
          ></SbRadioGroup
        >
      </div>
      <SbRadioGroup default-value="secondary" orientation="horizontal" aria-label="Radio intents"
        ><SbRadioGroupItem
          v-for="intent in intents"
          :key="intent"
          :value="intent"
          :intent="intent"
          >{{ intent }}</SbRadioGroupItem
        ><SbRadioGroupItem value="invalid" invalid>Invalid</SbRadioGroupItem></SbRadioGroup
      >
    </section>

    <section id="switch" class="space-y-5">
      <h3 class="font-display text-2xl font-semibold">Switch</h3>
      <div class="flex flex-wrap items-center gap-6">
        <label
          v-for="size in sizes"
          :key="size"
          class="inline-flex min-h-8 items-center gap-2.5 text-sm"
          ><SbSwitch :size="size" :default-value="true" :aria-label="`${size} switch`" />{{
            size
          }}</label
        ><label
          v-for="intent in intents"
          :key="intent"
          class="inline-flex min-h-8 items-center gap-2.5 text-sm"
          ><SbSwitch :intent="intent" :default-value="true" :aria-label="`${intent} switch`" />{{
            intent
          }}</label
        ><label class="inline-flex min-h-8 items-center gap-2.5 text-sm"
          ><SbSwitch disabled aria-label="Disabled switch" />Disabled</label
        ><label class="inline-flex min-h-8 items-center gap-2.5 text-sm"
          ><SbSwitch disabled :default-value="true" aria-label="Disabled on switch" />Disabled
          on</label
        >
      </div>
    </section>

    <section id="slider" class="space-y-5">
      <h3 class="font-display text-2xl font-semibold">Slider</h3>
      <div class="grid min-w-0 gap-8 sm:grid-cols-3">
        <div v-for="size in sizes" :key="size" class="space-y-3">
          <SbLabel>{{ size }} volume</SbLabel
          ><SbSlider :size="size" :default-value="[40]" :thumb-labels="[`${size} volume`]" />
        </div>
        <div class="space-y-3">
          <SbLabel>Range</SbLabel
          ><SbSlider :default-value="[20, 80]" :thumb-labels="['Minimum range', 'Maximum range']" />
        </div>
        <div class="space-y-3">
          <SbLabel>Volume {{ volume?.[0] }}</SbLabel
          ><SbSlider v-model="volume" :thumb-labels="['Volume']" />
        </div>
        <div class="space-y-3">
          <SbLabel>Disabled</SbLabel
          ><SbSlider disabled :default-value="[50]" :thumb-labels="['Locked volume']" />
        </div>
      </div>
      <SbSlider orientation="vertical" :default-value="[60]" :thumb-labels="['Vertical volume']" />
    </section>

    <section id="number-field" class="space-y-5">
      <h3 class="font-display text-2xl font-semibold">Number field</h3>
      <div class="grid min-w-0 gap-6 sm:grid-cols-3">
        <div v-for="size in sizes" :key="size" class="space-y-2">
          <SbLabel :for="`attribute-${size}`">Attribute {{ size }}</SbLabel
          ><SbNumberField
            :id="`attribute-${size}`"
            :size="size"
            :default-value="5"
            :min="3"
            :max="20"
            :label="`Attribute ${size}`"
          />
        </div>
        <SbNumberField label="Disabled attribute" :default-value="10" disabled /><SbNumberField
          label="Invalid attribute"
          :default-value="25"
          invalid
        /><SbNumberField label="Custom composition" :default-value="77"
          ><SbNumberFieldInput
            aria-label="Custom amount" /><SbNumberFieldDecrement /><SbNumberFieldIncrement
        /></SbNumberField>
      </div>
    </section>

    <section id="pin-input" class="space-y-5">
      <h3 class="font-display text-2xl font-semibold">PIN input</h3>
      <div class="grid min-w-0 gap-6 sm:grid-cols-3">
        <div v-for="size in sizes" :key="size" class="space-y-2">
          <SbLabel>{{ size }} access code</SbLabel
          ><SbPinInput :aria-label="`${size} access code`" placeholder="-" otp
            ><SbPinInputInput v-for="index in 4" :key="index" :index="index - 1" :size="size"
          /></SbPinInput>
        </div>
        <div class="space-y-2">
          <SbLabel>Masked</SbLabel
          ><SbPinInput v-model="pin" mask
            ><SbPinInputInput v-for="index in 4" :key="index" :index="index - 1"
          /></SbPinInput>
        </div>
        <div class="space-y-2">
          <SbLabel>Disabled</SbLabel
          ><SbPinInput disabled :default-value="['7', '7']"
            ><SbPinInputInput v-for="index in 4" :key="index" :index="index - 1"
          /></SbPinInput>
        </div>
      </div>
    </section>

    <section id="tags-input" class="space-y-5">
      <h3 class="font-display text-2xl font-semibold">Tags input</h3>
      <div class="grid min-w-0 gap-6 sm:grid-cols-3">
        <SbTagsInput v-for="size in sizes" :key="size" :size="size" :default-value="['Netrunner']"
          ><SbTagsInputItem value="Netrunner"
            ><SbTagsInputItemText /><SbTagsInputItemDelete /></SbTagsInputItem
          ><SbTagsInputInput
            :aria-label="`${size} tags`"
            placeholder="Add tag" /><SbTagsInputClear /></SbTagsInput
        ><SbTagsInput disabled :default-value="['Locked']"
          ><SbTagsInputItem value="Locked"
            ><SbTagsInputItemText /><SbTagsInputItemDelete /></SbTagsInputItem
          ><SbTagsInputInput aria-label="Disabled tags" /><SbTagsInputClear
        /></SbTagsInput>
      </div>
    </section>

    <section id="editable" class="space-y-5">
      <h3 class="font-display text-2xl font-semibold">Editable</h3>
      <SbEditable
        v-for="size in sizes"
        :key="size"
        :default-value="`Courier ${size}`"
        activation-mode="none"
        submit-mode="enter"
        class="max-w-lg"
        ><SbEditableArea
          ><SbEditablePreview /><SbEditableInput
            :size="size"
            :label="`Edit ${size} name`" /></SbEditableArea
        ><SbEditableEditTrigger /><SbEditableSubmitTrigger /><SbEditableCancelTrigger
      /></SbEditable>
      <SbEditable default-value="Locked record" disabled class="max-w-lg"
        ><SbEditableArea><SbEditablePreview /><SbEditableInput /></SbEditableArea
        ><SbEditableEditTrigger
      /></SbEditable>
    </section>

    <section id="tag-group" class="space-y-5">
      <h3 class="font-display text-2xl font-semibold">Tag group</h3>
      <SbTagGroup
        v-model="selectedDistricts"
        selection-mode="multiple"
        aria-label="Districts"
        @remove="removeDistricts"
        ><SbTagGroupItem v-for="tag in tags" :key="tag" :value="tag" :text-value="tag"
          ><SbTagGroupItemText>{{ tag }}</SbTagGroupItemText
          ><SbTagGroupItemDelete /></SbTagGroupItem
        ><SbTagGroupItem value="locked" disabled
          ><SbTagGroupItemText>Locked district</SbTagGroupItemText
          ><SbTagGroupItemDelete /></SbTagGroupItem
      ></SbTagGroup>
    </section>
  </div>
</template>
