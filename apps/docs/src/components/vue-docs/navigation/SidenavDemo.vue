<script setup lang="ts">
import { ref } from 'vue'
import {
  SbProvider,
  SbSidenav,
  SbSidenavGroup,
  SbSidenavItem,
  SbSidenavLink,
  SbSidenavList,
} from '@static-bloom/vue'

const groups = [
  { label: 'Traffic', links: ['Routes', 'Rate limits', 'Peering'] },
  { label: 'Security', links: ['Keys', 'Audit log'] },
]
const current = ref('Routes')
</script>

<template>
  <SbProvider class="w-full max-w-xs">
    <SbSidenav label="Console sections">
      <SbSidenavGroup v-for="group in groups" :key="group.label" :label="group.label">
        <SbSidenavList>
          <SbSidenavItem v-for="link in group.links" :key="link">
            <SbSidenavLink
              href="#sbsidenav"
              :current="link === current"
              @click.prevent="current = link"
              >{{ link }}</SbSidenavLink
            >
          </SbSidenavItem>
        </SbSidenavList>
      </SbSidenavGroup>
    </SbSidenav>
  </SbProvider>
</template>
