<script setup lang="ts">
import {
  SbBreadcrumb,
  SbBreadcrumbEllipsis,
  SbBreadcrumbItem,
  SbBreadcrumbLink,
  SbBreadcrumbList,
  SbBreadcrumbPage,
  SbBreadcrumbSeparator,
  SbProvider,
} from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <SbBreadcrumb>
      <SbBreadcrumbList>
        <SbBreadcrumbItem>
          <SbBreadcrumbLink href="#sbbreadcrumb">Map</SbBreadcrumbLink>
        </SbBreadcrumbItem>
        <SbBreadcrumbSeparator />
        <SbBreadcrumbItem>
          <SbBreadcrumbEllipsis />
        </SbBreadcrumbItem>
        <SbBreadcrumbSeparator />
        <SbBreadcrumbItem>
          <SbBreadcrumbLink href="#sbbreadcrumb">Harbor</SbBreadcrumbLink>
        </SbBreadcrumbItem>
        <SbBreadcrumbSeparator />
        <SbBreadcrumbItem>
          <SbBreadcrumbPage>Dockside depot</SbBreadcrumbPage>
        </SbBreadcrumbItem>
      </SbBreadcrumbList>
    </SbBreadcrumb>
  </SbProvider>
</template>
