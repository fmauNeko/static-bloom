/** Demo content for the playground: invented names, places and items only. */
import type { Component } from 'vue'
import {
  Battery,
  CircuitBoard,
  Cookie,
  Cpu,
  Crosshair,
  Disc3,
  Eye,
  FlaskConical,
  HardDrive,
  KeyRound,
  Shield,
  Swords,
  Syringe,
  Target,
  Zap,
} from '@lucide/vue'
import type { AccentName } from '@static-bloom/vue'
import type { Vitals } from './game'

export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary'

/** Rarity tiers use the palette accents: chrome, acid, ion, ultraviolet, sodium. */
export const rarityAccent = {
  common: 'chrome',
  uncommon: 'acid',
  rare: 'ion',
  epic: 'ultraviolet',
  legendary: 'sodium',
} as const satisfies Record<Rarity, AccentName>

export type ItemCategory = 'weapons' | 'cyberware' | 'consumables' | 'misc'

export const itemCategories: readonly {
  readonly id: ItemCategory | 'all'
  readonly label: string
}[] = [
  { id: 'all', label: 'All' },
  { id: 'weapons', label: 'Weapons' },
  { id: 'cyberware', label: 'Cyberware' },
  { id: 'consumables', label: 'Consumables' },
  { id: 'misc', label: 'Misc' },
]

export interface ItemStat {
  readonly label: string
  readonly value: string
}

export interface Item {
  readonly id: string
  readonly name: string
  readonly category: ItemCategory
  readonly rarity: Rarity
  readonly icon: Component
  /** Weight of one unit, kg. */
  readonly weight: number
  /** Sell price of one unit, credits. */
  readonly value: number
  readonly quantity: number
  readonly description: string
  readonly stats: readonly ItemStat[]
  /** Consumables: what one use does to the vitals. */
  readonly effect?: Partial<Vitals>
}

export const items: readonly Item[] = [
  {
    id: 'arc-pistol',
    name: 'Arc pistol',
    category: 'weapons',
    rarity: 'rare',
    icon: Zap,
    weight: 1.4,
    value: 2400,
    quantity: 1,
    description: 'Discharges a tight electric arc that jumps between close targets.',
    stats: [
      { label: 'Damage', value: '42' },
      { label: 'Fire rate', value: '3.1/s' },
      { label: 'Range', value: '18 m' },
    ],
  },
  {
    id: 'rail-carbine',
    name: 'Rail carbine',
    category: 'weapons',
    rarity: 'epic',
    icon: Crosshair,
    weight: 3.8,
    value: 6800,
    quantity: 1,
    description: 'Magnetic rails push slugs through cover. Charges between shots.',
    stats: [
      { label: 'Damage', value: '118' },
      { label: 'Charge', value: '0.8 s' },
      { label: 'Range', value: '60 m' },
    ],
  },
  {
    id: 'shock-baton',
    name: 'Shock baton',
    category: 'weapons',
    rarity: 'uncommon',
    icon: Swords,
    weight: 1.1,
    value: 900,
    quantity: 1,
    description: 'Collapsible baton with a stun charge in the tip.',
    stats: [
      { label: 'Damage', value: '24' },
      { label: 'Stun', value: '1.5 s' },
    ],
  },
  {
    id: 'flechette',
    name: 'Flechette shotgun',
    category: 'weapons',
    rarity: 'common',
    icon: Target,
    weight: 4.2,
    value: 1300,
    quantity: 1,
    description: 'Fires a cloud of needles. Brutal up close, useless at range.',
    stats: [
      { label: 'Damage', value: '12 x 9' },
      { label: 'Range', value: '8 m' },
    ],
  },
  {
    id: 'optic-overlay',
    name: 'Optic overlay Mk II',
    category: 'cyberware',
    rarity: 'rare',
    icon: Eye,
    weight: 0.2,
    value: 3900,
    quantity: 1,
    description: 'Tags hostiles, reads threat levels and marks loot through walls.',
    stats: [
      { label: 'Scan range', value: '35 m' },
      { label: 'Tags', value: '6' },
    ],
  },
  {
    id: 'reflex-booster',
    name: 'Reflex booster',
    category: 'cyberware',
    rarity: 'legendary',
    icon: Cpu,
    weight: 0.3,
    value: 14_500,
    quantity: 1,
    description: 'Slows perceived time for four seconds after a dodge.',
    stats: [
      { label: 'Duration', value: '4 s' },
      { label: 'Cooldown', value: '30 s' },
      { label: 'Heat', value: '+22' },
    ],
  },
  {
    id: 'subdermal',
    name: 'Subdermal plating',
    category: 'cyberware',
    rarity: 'uncommon',
    icon: Shield,
    weight: 1.6,
    value: 2100,
    quantity: 1,
    description: 'Woven plates under the skin. Absorbs a share of every hit.',
    stats: [{ label: 'Armor', value: '+15' }],
  },
  {
    id: 'heat-sink',
    name: 'Heat sink implant',
    category: 'cyberware',
    rarity: 'epic',
    icon: CircuitBoard,
    weight: 0.5,
    value: 7200,
    quantity: 1,
    description: 'Dumps cyberware heat twice as fast while you stand still.',
    stats: [{ label: 'Cooling', value: 'x2' }],
  },
  {
    id: 'stim-pack',
    name: 'Stim pack',
    category: 'consumables',
    rarity: 'common',
    icon: Syringe,
    weight: 0.1,
    value: 120,
    quantity: 4,
    description: 'Restores 25 health over two seconds.',
    stats: [{ label: 'Health', value: '+25' }],
    effect: { health: 25 },
  },
  {
    id: 'coolant-vial',
    name: 'Coolant vial',
    category: 'consumables',
    rarity: 'uncommon',
    icon: FlaskConical,
    weight: 0.2,
    value: 340,
    quantity: 2,
    description: 'Flushes cyberware heat in one gulp. Tastes like batteries.',
    stats: [{ label: 'Heat', value: '-30' }],
    effect: { heat: -30 },
  },
  {
    id: 'nutri-bar',
    name: 'Nutri bar',
    category: 'consumables',
    rarity: 'common',
    icon: Cookie,
    weight: 0.1,
    value: 15,
    quantity: 6,
    description: 'Protein, salt and something that might be fruit.',
    stats: [{ label: 'Stamina', value: '+20' }],
    effect: { stamina: 20 },
  },
  {
    id: 'cell-pack',
    name: 'Armor cell pack',
    category: 'consumables',
    rarity: 'rare',
    icon: Battery,
    weight: 0.4,
    value: 680,
    quantity: 2,
    description: 'Recharges subdermal plating in the field.',
    stats: [{ label: 'Armor', value: '+30' }],
    effect: { armor: 30 },
  },
  {
    id: 'data-shard',
    name: 'Courier data shard',
    category: 'misc',
    rarity: 'legendary',
    icon: HardDrive,
    weight: 0.1,
    value: 0,
    quantity: 1,
    description: 'Sealed delivery for the cold-chain job. Do not open.',
    stats: [{ label: 'Contract', value: 'J-201' }],
  },
  {
    id: 'scrap-circuit',
    name: 'Scrap circuit',
    category: 'misc',
    rarity: 'common',
    icon: CircuitBoard,
    weight: 0.05,
    value: 8,
    quantity: 12,
    description: 'Crafting component pulled from dead drones.',
    stats: [{ label: 'Crafting', value: 'Tier 1' }],
  },
  {
    id: 'access-key',
    name: 'Dockside access key',
    category: 'misc',
    rarity: 'rare',
    icon: KeyRound,
    weight: 0.05,
    value: 0,
    quantity: 1,
    description: 'Opens the service gates along Pier 9.',
    stats: [{ label: 'Doors', value: 'Pier 9' }],
  },
  {
    id: 'vinyl',
    name: 'Vintage vinyl',
    category: 'misc',
    rarity: 'epic',
    icon: Disc3,
    weight: 0.3,
    value: 5200,
    quantity: 1,
    description: 'A pressing nobody has played in sixty years. Collectors pay well.',
    stats: [{ label: 'Collectible', value: 'Yes' }],
  },
]

export const carryCapacityKg = 30

export type JobType = 'courier' | 'salvage' | 'escort' | 'netrun' | 'bounty'
export type Risk = 'low' | 'medium' | 'high'

export const jobTypes: readonly { readonly id: JobType; readonly label: string }[] = [
  { id: 'courier', label: 'Courier' },
  { id: 'salvage', label: 'Salvage' },
  { id: 'escort', label: 'Escort' },
  { id: 'netrun', label: 'Netrun' },
  { id: 'bounty', label: 'Bounty' },
]

export interface Job {
  readonly id: string
  readonly title: string
  readonly client: string
  readonly type: JobType
  readonly district: string
  readonly distanceKm: number
  readonly risk: Risk
  readonly payout: number
  readonly brief: string
}

export const jobs: readonly Job[] = [
  {
    id: 'J-201',
    title: 'Cold chain delivery',
    client: 'Ines Kade',
    type: 'courier',
    district: 'Harbor Ward',
    distanceKm: 1.2,
    risk: 'low',
    payout: 1800,
    brief:
      'Carry a sealed data shard from Pier 9 to a buyer in Neon Row. Keep it cold, keep it closed.',
  },
  {
    id: 'J-202',
    title: 'Relay node rescue',
    client: 'Ash Calder',
    type: 'netrun',
    district: 'Glass Heights',
    distanceKm: 3.4,
    risk: 'medium',
    payout: 4200,
    brief:
      'A rooftop relay is leaking traffic. Jack in, scrub the logs and reboot it before the owners notice.',
  },
  {
    id: 'J-203',
    title: 'Drone graveyard',
    client: 'Tomo Reyes',
    type: 'salvage',
    district: 'Old Foundry',
    distanceKm: 2.1,
    risk: 'low',
    payout: 1350,
    brief: 'Strip working cores from crashed delivery drones in the foundry yard.',
  },
  {
    id: 'J-204',
    title: 'Night market escort',
    client: 'Mei Laurent',
    type: 'escort',
    district: 'Neon Row',
    distanceKm: 0.8,
    risk: 'medium',
    payout: 2600,
    brief: 'Walk a vendor and her takings from the night market to the canal bank.',
  },
  {
    id: 'J-205',
    title: 'Skip trace: Varek',
    client: 'Harbor Watch',
    type: 'bounty',
    district: 'Canal District',
    distanceKm: 4.6,
    risk: 'high',
    payout: 7800,
    brief: 'A bail jumper is hiding on a houseboat. Bring him in breathing.',
  },
  {
    id: 'J-206',
    title: 'Medical cold run',
    client: 'Lio Varga',
    type: 'courier',
    district: 'Glass Heights',
    distanceKm: 2.9,
    risk: 'low',
    payout: 1600,
    brief: 'Rush a cooler of donor tissue to a clinic before the ice packs give out.',
  },
  {
    id: 'J-207',
    title: 'Firewall stress test',
    client: 'Kestrel Systems',
    type: 'netrun',
    district: 'Skyline Terrace',
    distanceKm: 6.2,
    risk: 'high',
    payout: 9100,
    brief:
      'A paid intrusion test. The contract says nobody shoots at you. The contract has been wrong before.',
  },
  {
    id: 'J-208',
    title: 'Scrapyard sweep',
    client: 'Tomo Reyes',
    type: 'salvage',
    district: 'Old Foundry',
    distanceKm: 2.4,
    risk: 'medium',
    payout: 2200,
    brief: 'Clear squatters out of the scrapyard and tag anything worth hauling.',
  },
  {
    id: 'J-209',
    title: 'Convoy shadow',
    client: 'Ines Kade',
    type: 'escort',
    district: 'Harbor Ward',
    distanceKm: 1.7,
    risk: 'high',
    payout: 6400,
    brief: 'Tail a freight convoy from the docks and deal with anyone who tries to board it.',
  },
  {
    id: 'J-210',
    title: 'Lost courier',
    client: 'Dispatch',
    type: 'courier',
    district: 'Canal District',
    distanceKm: 3.8,
    risk: 'medium',
    payout: 2900,
    brief: 'A runner went dark with a package. Find the runner, then the package.',
  },
  {
    id: 'J-211',
    title: 'Signal jammer bounty',
    client: 'Harbor Watch',
    type: 'bounty',
    district: 'Neon Row',
    distanceKm: 1.1,
    risk: 'medium',
    payout: 3500,
    brief: 'Someone is jamming emergency bands around Neon Row. Find the jammer and its owner.',
  },
  {
    id: 'J-212',
    title: 'Archive extraction',
    client: 'Ash Calder',
    type: 'netrun',
    district: 'Old Foundry',
    distanceKm: 2.6,
    risk: 'low',
    payout: 1900,
    brief: 'Copy an old municipal archive off a decommissioned server rack.',
  },
  {
    id: 'J-213',
    title: 'Rooftop parcel',
    client: 'Dispatch',
    type: 'courier',
    district: 'Skyline Terrace',
    distanceKm: 5.3,
    risk: 'low',
    payout: 1450,
    brief: 'Deliver a parcel to a penthouse. Use the service lift.',
  },
  {
    id: 'J-214',
    title: 'Wreck recovery',
    client: 'Mei Laurent',
    type: 'salvage',
    district: 'Canal District',
    distanceKm: 4.1,
    risk: 'high',
    payout: 5600,
    brief: 'Raise a sunken delivery van from the canal before the scavengers do.',
  },
]

export interface Contact {
  readonly id: string
  readonly name: string
  readonly role: string
  readonly initials: string
  readonly status: 'online' | 'away' | 'busy' | 'offline'
}

export const contacts: readonly Contact[] = [
  { id: 'ines', name: 'Ines Kade', role: 'Fixer', initials: 'IK', status: 'online' },
  { id: 'tomo', name: 'Tomo Reyes', role: 'Mechanic', initials: 'TR', status: 'busy' },
  { id: 'ash', name: 'Ash Calder', role: 'Netrunner', initials: 'AC', status: 'online' },
  { id: 'lio', name: 'Lio Varga', role: 'Street medic', initials: 'LV', status: 'away' },
  {
    id: 'mei',
    name: 'Mei Laurent',
    role: 'Night market vendor',
    initials: 'ML',
    status: 'offline',
  },
]

export interface Thread {
  readonly id: string
  readonly contactId: string
  readonly preview: string
  readonly time: string
  readonly unread: number
}

export const threads: readonly Thread[] = [
  {
    id: 't-ines',
    contactId: 'ines',
    preview: 'Cold chain run is yours if you want it. Pier 9, before midnight.',
    time: '21:42',
    unread: 2,
  },
  {
    id: 't-ash',
    contactId: 'ash',
    preview: 'Relay node 4 is dirty. Do not jack in without a filter.',
    time: '21:15',
    unread: 1,
  },
  {
    id: 't-tomo',
    contactId: 'tomo',
    preview: 'Bike is ready. Paint is on the house this time.',
    time: '19:03',
    unread: 0,
  },
  {
    id: 't-lio',
    contactId: 'lio',
    preview: 'Bring two stim packs back next time, please.',
    time: 'Yesterday',
    unread: 0,
  },
  {
    id: 't-mei',
    contactId: 'mei',
    preview: 'Stall moves to the canal bank on Friday.',
    time: 'Mon',
    unread: 0,
  },
]

export interface Skill {
  readonly id: string
  readonly name: string
  readonly level: number
  /** Progress to the next level, 0-100. */
  readonly progress: number
  readonly summary: string
  readonly next: string
}

export const skills: readonly Skill[] = [
  {
    id: 'netrunning',
    name: 'Netrunning',
    level: 9,
    progress: 64,
    summary: 'Breach, scrub and reroute networks.',
    next: 'Level 10 unlocks Deep dive.',
  },
  {
    id: 'driving',
    name: 'Driving',
    level: 8,
    progress: 30,
    summary: 'Handling, drifting and chase escapes.',
    next: 'Level 9 shortens boost cooldown.',
  },
  {
    id: 'engineering',
    name: 'Engineering',
    level: 7,
    progress: 82,
    summary: 'Repairs, crafting and drone control.',
    next: 'Level 8 unlocks tier 3 crafting.',
  },
  {
    id: 'combat',
    name: 'Combat',
    level: 6,
    progress: 45,
    summary: 'Firearms, blades and recoil control.',
    next: 'Level 7 improves aim stability.',
  },
  {
    id: 'stealth',
    name: 'Stealth',
    level: 4,
    progress: 12,
    summary: 'Moving unseen and silent takedowns.',
    next: 'Level 5 quiets footsteps on metal.',
  },
]

export type Perk = { name: string; unlocked: boolean; children?: Perk[] }

export const perks: Perk[] = [
  {
    name: 'Netrunning',
    unlocked: true,
    children: [
      { name: 'Signal ghost', unlocked: true },
      { name: 'Packet storm', unlocked: true },
      { name: 'Deep dive', unlocked: false },
    ],
  },
  {
    name: 'Engineering',
    unlocked: true,
    children: [
      { name: 'Field repair', unlocked: true },
      { name: 'Overclocked optics', unlocked: false },
    ],
  },
  {
    name: 'Driving',
    unlocked: true,
    children: [
      { name: 'Drift line', unlocked: true },
      { name: 'Slipstream', unlocked: false },
    ],
  },
  { name: 'Combat', unlocked: false, children: [{ name: 'Steady aim', unlocked: false }] },
]

export interface QuestStep {
  readonly title: string
  readonly detail: string
}

export const questline: readonly QuestStep[] = [
  { title: 'Arrive in the city', detail: 'Rent a room in Glass Heights' },
  { title: 'Earn a fixer\u2019s trust', detail: 'Finish three jobs for Ines Kade' },
  { title: 'The cold chain', detail: 'Deliver the sealed shard' },
  { title: 'Skyline Terrace', detail: 'Meet the buyer in person' },
]

export const spawnPoints: readonly {
  readonly id: string
  readonly label: string
  readonly detail: string
}[] = [
  { id: 'apartment', label: 'Apartment', detail: 'Glass Heights' },
  { id: 'garage', label: 'Garage', detail: 'Old Foundry' },
  { id: 'last', label: 'Last location', detail: 'Where you logged off' },
]
