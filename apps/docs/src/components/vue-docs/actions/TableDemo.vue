<script setup lang="ts">
import {
  SbProvider,
  SbTable,
  SbTableCaption,
  SbTableHeader,
  SbTableHead,
  SbTableBody,
  SbTableRow,
  SbTableCell,
  SbTableFooter,
} from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <SbTable striped hover>
      <SbTableCaption>Available contracts</SbTableCaption>
      <SbTableHeader
        ><SbTableRow
          ><SbTableHead>Route</SbTableHead><SbTableHead>Status</SbTableHead></SbTableRow
        ></SbTableHeader
      >
      <SbTableBody>
        <SbTableRow><SbTableCell>Harbor</SbTableCell><SbTableCell>Open</SbTableCell></SbTableRow>
        <SbTableRow
          ><SbTableCell>North depot</SbTableCell><SbTableCell>Assigned</SbTableCell></SbTableRow
        >
      </SbTableBody>
      <SbTableFooter
        ><SbTableRow
          ><SbTableCell colspan="2">Two contracts</SbTableCell></SbTableRow
        ></SbTableFooter
      >
    </SbTable>
  </SbProvider>
</template>
