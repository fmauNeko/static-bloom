<script setup lang="ts">
import { computed } from 'vue'
import { Check, Lock } from '@lucide/vue'
import {
  SbAccordion,
  SbAccordionContent,
  SbAccordionItem,
  SbAccordionTrigger,
  SbAvatar,
  SbAvatarFallback,
  SbBadge,
  SbCard,
  SbCardContent,
  SbCardHeader,
  SbCardTitle,
  SbColorPicker,
  SbDatePicker,
  SbProgress,
  SbRadioGroup,
  SbRadioGroupItem,
  SbStepper,
  SbStepperDescription,
  SbStepperIndicator,
  SbStepperItem,
  SbStepperSeparator,
  SbStepperTitle,
  SbStepperTrigger,
  SbTree,
  SbTreeItem,
} from '@static-bloom/vue'
import { birthDate, character, paintPresets, profile, questStep, setBirthDate } from '../character'
import { perks, questline, skills, spawnPoints, type Perk } from '../data'

const presets = paintPresets()
if (character.paint === '') character.paint = presets[0]?.value ?? ''
const paintName = computed(
  () => presets.find((preset) => preset.value === character.paint)?.label ?? 'Custom',
)
const xpPercent = Math.round((profile.xp / profile.xpForNextLevel) * 100)

function onSpawn(value: unknown): void {
  const match = spawnPoints.find((point) => point.id === value)
  if (match) character.spawn = match.id
}

function onPaint(value: string): void {
  character.paint = value
}

const perkKey = (perk: Perk): string => perk.name
</script>

<template>
  <div
    class="grid h-full min-h-0 grid-cols-[minmax(0,22rem)_minmax(0,1fr)_minmax(0,22rem)] items-start gap-4 overflow-y-auto pe-1"
  >
    <SbCard>
      <SbCardContent class="grid gap-6">
        <div class="flex items-center gap-4">
          <SbAvatar size="2xl" status="online"
            ><SbAvatarFallback>{{ profile.initials }}</SbAvatarFallback></SbAvatar
          >
          <div class="min-w-0">
            <h2 class="truncate font-display text-2xl font-semibold tracking-tight text-fg">
              {{ profile.name }}
            </h2>
            <p class="text-sm text-fg-muted">{{ profile.role }} · Level {{ profile.level }}</p>
          </div>
        </div>

        <div class="grid gap-2">
          <p class="flex items-baseline justify-between text-sm">
            <span id="xp-label" class="text-fg-muted">Experience</span>
            <span class="font-mono tabular-nums text-fg"
              >{{ profile.xp.toLocaleString('en-US') }} /
              {{ profile.xpForNextLevel.toLocaleString('en-US') }} XP</span
            >
          </p>
          <SbProgress :model-value="xpPercent" glow aria-labelledby="xp-label" />
        </div>

        <div class="grid gap-2">
          <span class="text-sm text-fg-muted" aria-hidden="true">Birth date</span>
          <SbDatePicker
            :model-value="birthDate"
            label="Birth date"
            trigger-label="Choose birth date"
            close-on-select
            @update:model-value="setBirthDate"
          />
        </div>

        <div class="grid gap-3">
          <p id="spawn-label" class="text-sm text-fg-muted">Spawn point</p>
          <SbRadioGroup
            :model-value="character.spawn"
            aria-labelledby="spawn-label"
            class="grid gap-3"
            @update:model-value="onSpawn"
          >
            <SbRadioGroupItem v-for="point in spawnPoints" :key="point.id" :value="point.id">
              {{ point.label }} <span class="text-fg-subtle">· {{ point.detail }}</span>
            </SbRadioGroupItem>
          </SbRadioGroup>
        </div>

        <div class="grid gap-2">
          <p class="flex items-baseline justify-between text-sm">
            <span class="text-fg-muted">Vehicle paint</span>
            <span class="text-fg">{{ paintName }}</span>
          </p>
          <SbColorPicker
            :model-value="character.paint"
            label="Vehicle paint"
            :presets="presets"
            class="justify-self-start"
            @update:model-value="onPaint"
          />
        </div>
      </SbCardContent>
    </SbCard>

    <div class="grid gap-4">
      <SbCard>
        <SbCardHeader><SbCardTitle as="h2">Skills</SbCardTitle></SbCardHeader>
        <SbCardContent>
          <SbAccordion type="single" collapsible>
            <SbAccordionItem v-for="skill in skills" :key="skill.id" :value="skill.id">
              <SbAccordionTrigger>
                <span class="flex flex-1 items-center justify-between gap-3 pe-3">
                  {{ skill.name }}
                  <SbBadge variant="outline" intent="neutral" size="sm"
                    >Lv {{ skill.level }}</SbBadge
                  >
                </span>
              </SbAccordionTrigger>
              <SbAccordionContent>
                <div class="grid gap-3 pb-1">
                  <p class="text-fg-muted">{{ skill.summary }}</p>
                  <div class="grid gap-1.5">
                    <p class="flex justify-between font-mono text-xs tabular-nums text-fg-subtle">
                      <span>Level {{ skill.level + 1 }}</span
                      ><span>{{ skill.progress }}%</span>
                    </p>
                    <SbProgress
                      :model-value="skill.progress"
                      intent="secondary"
                      size="sm"
                      :label="`${skill.name} progress to level ${skill.level + 1}`"
                    />
                  </div>
                  <p class="text-sm text-fg">{{ skill.next }}</p>
                </div>
              </SbAccordionContent>
            </SbAccordionItem>
          </SbAccordion>
        </SbCardContent>
      </SbCard>

      <SbCard>
        <SbCardHeader><SbCardTitle as="h2">Perks</SbCardTitle></SbCardHeader>
        <SbCardContent>
          <SbTree
            v-slot="{ flattenItems }"
            :items="perks"
            :get-key="perkKey"
            :default-expanded="['Netrunning']"
            aria-label="Perk tree"
          >
            <SbTreeItem
              v-for="item in flattenItems"
              :key="item._id"
              v-bind="item.bind"
              :has-children="item.hasChildren"
            >
              <span
                class="flex flex-1 items-center justify-between gap-2"
                :class="item.value.unlocked ? 'text-fg' : 'text-fg-subtle'"
              >
                {{ item.value.name }}
                <Check
                  v-if="item.value.unlocked"
                  class="size-4 text-success"
                  role="img"
                  aria-label="Unlocked"
                />
                <Lock v-else class="size-4" role="img" aria-label="Locked" />
              </span>
            </SbTreeItem>
          </SbTree>
        </SbCardContent>
      </SbCard>
    </div>

    <SbCard>
      <SbCardHeader><SbCardTitle as="h2">Questline</SbCardTitle></SbCardHeader>
      <SbCardContent>
        <SbStepper :model-value="questStep" orientation="vertical" aria-label="Questline">
          <SbStepperItem
            v-for="(quest, index) in questline"
            :key="quest.title"
            v-slot="{ state }"
            :step="index + 1"
          >
            <SbStepperTrigger>
              <SbStepperIndicator>
                <Check v-if="state === 'completed'" class="size-4" aria-hidden="true" />
                <span v-else>{{ index + 1 }}</span>
              </SbStepperIndicator>
              <SbStepperTitle as="span">{{ quest.title }}</SbStepperTitle>
            </SbStepperTrigger>
            <SbStepperDescription class="ps-12">{{ quest.detail }}</SbStepperDescription>
            <SbStepperSeparator v-if="index < questline.length - 1" />
          </SbStepperItem>
        </SbStepper>
      </SbCardContent>
    </SbCard>
  </div>
</template>
