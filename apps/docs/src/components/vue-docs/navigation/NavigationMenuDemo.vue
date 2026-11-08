<script setup lang="ts">
import {
  SbNavigationMenu,
  SbNavigationMenuContent,
  SbNavigationMenuIndicator,
  SbNavigationMenuItem,
  SbNavigationMenuLink,
  SbNavigationMenuList,
  SbNavigationMenuTrigger,
  SbNavigationMenuViewport,
  SbProvider,
} from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <SbNavigationMenu aria-label="City guide">
      <SbNavigationMenuList>
        <SbNavigationMenuItem value="districts">
          <SbNavigationMenuTrigger>Districts</SbNavigationMenuTrigger>
          <SbNavigationMenuContent>
            <SbNavigationMenuLink href="#sbnavigationmenu" active>Harbor</SbNavigationMenuLink>
            <SbNavigationMenuLink href="#sbnavigationmenu">Old town</SbNavigationMenuLink>
            <SbNavigationMenuLink href="#sbnavigationmenu">Industrial zone</SbNavigationMenuLink>
          </SbNavigationMenuContent>
        </SbNavigationMenuItem>
        <SbNavigationMenuItem value="services">
          <SbNavigationMenuTrigger>Services</SbNavigationMenuTrigger>
          <SbNavigationMenuContent>
            <SbNavigationMenuLink href="#sbnavigationmenu">Garages</SbNavigationMenuLink>
            <SbNavigationMenuLink href="#sbnavigationmenu">Clinics</SbNavigationMenuLink>
          </SbNavigationMenuContent>
        </SbNavigationMenuItem>
        <SbNavigationMenuIndicator />
      </SbNavigationMenuList>
      <SbNavigationMenuViewport align="start" />
    </SbNavigationMenu>
  </SbProvider>
</template>
