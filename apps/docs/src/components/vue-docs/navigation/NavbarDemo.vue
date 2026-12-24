<script setup lang="ts">
import { ref } from 'vue'
import {
  SbButton,
  SbNavbar,
  SbNavbarActions,
  SbNavbarBrand,
  SbNavbarLink,
  SbProvider,
} from '@static-bloom/vue'

const sections = ['Relays', 'Routes', 'Audit log']
const current = ref('Relays')
</script>

<template>
  <SbProvider class="w-full">
    <SbNavbar label="Console">
      <template #brand>
        <SbNavbarBrand href="#sbnavbar">Relay console</SbNavbarBrand>
      </template>
      <SbNavbarLink
        v-for="section in sections"
        :key="section"
        href="#sbnavbar"
        :current="section === current"
        @click.prevent="current = section"
        >{{ section }}</SbNavbarLink
      >
      <template #actions>
        <SbNavbarActions>
          <SbButton size="sm" variant="outline" @click="current = 'Relays'">Home</SbButton>
        </SbNavbarActions>
      </template>
    </SbNavbar>
  </SbProvider>
</template>
