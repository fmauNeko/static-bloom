import type { Component } from 'vue'
import { Backpack, BriefcaseBusiness, Gauge, Smartphone, UserRound } from '@lucide/vue'
import type { MenuScreenId, ScreenId } from './game'

export interface ScreenMeta<Id extends ScreenId = ScreenId> {
  readonly id: Id
  readonly label: string
  readonly icon: Component
}

export const hudScreen: ScreenMeta<'hud'> = { id: 'hud', label: 'HUD', icon: Gauge }

export const menuScreens: readonly ScreenMeta<MenuScreenId>[] = [
  { id: 'inventory', label: 'Inventory', icon: Backpack },
  { id: 'phone', label: 'Phone', icon: Smartphone },
  { id: 'jobs', label: 'Jobs', icon: BriefcaseBusiness },
  { id: 'character', label: 'Character', icon: UserRound },
]

export const allScreens: readonly ScreenMeta[] = [hudScreen, ...menuScreens]
