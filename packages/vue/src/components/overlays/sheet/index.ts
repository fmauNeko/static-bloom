/*
 * A sheet is a Dialog docked to a viewport edge: only the content differs. The other parts are the
 * dialog parts under sheet names (same Reka anatomy, same header/body/footer styling).
 */
export { default as SbSheetContent, type SbSheetContentProps } from './SbSheetContent.vue'
export { default as SbSheet, type SbDialogProps as SbSheetProps } from '../dialog/SbDialog.vue'
export {
  default as SbSheetTrigger,
  type SbDialogTriggerProps as SbSheetTriggerProps,
} from '../dialog/SbDialogTrigger.vue'
export {
  default as SbSheetHeader,
  type SbDialogHeaderProps as SbSheetHeaderProps,
} from '../dialog/SbDialogHeader.vue'
export {
  default as SbSheetBody,
  type SbDialogBodyProps as SbSheetBodyProps,
} from '../dialog/SbDialogBody.vue'
export {
  default as SbSheetFooter,
  type SbDialogFooterProps as SbSheetFooterProps,
} from '../dialog/SbDialogFooter.vue'
export {
  default as SbSheetTitle,
  type SbDialogTitleProps as SbSheetTitleProps,
} from '../dialog/SbDialogTitle.vue'
export {
  default as SbSheetDescription,
  type SbDialogDescriptionProps as SbSheetDescriptionProps,
} from '../dialog/SbDialogDescription.vue'
export {
  default as SbSheetClose,
  type SbDialogCloseProps as SbSheetCloseProps,
} from '../dialog/SbDialogClose.vue'
export type { SheetVariants } from '../../../theme/sheet'
