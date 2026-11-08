import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { combobox, comboboxInput } from './combobox'

export const autocomplete = tv({ extend: combobox })
export const autocompleteInput = tv({ extend: comboboxInput })
export type AutocompleteVariants = VariantProps<typeof autocompleteInput>
