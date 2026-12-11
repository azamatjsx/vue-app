<script setup lang="ts">
import { RouterLink } from "vue-router";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
] as const;
</script>

<template>
  <header class="border-b border-border bg-card/80 backdrop-blur">
    <div class="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
      <RouterLink to="/" class="flex items-center gap-2 text-lg font-bold text-secondary">
        <span class="inline-block size-3 rounded-full bg-primary" aria-hidden="true" />
        my-app
      </RouterLink>
      <nav class="flex gap-1">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="rounded-md px-3 py-1.5 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-ink"
          exact-active-class="bg-primary/10 !text-primary"
        >
          {{ link.label }}
        </RouterLink>
      </nav>
    </div>
  </header>
</template>
