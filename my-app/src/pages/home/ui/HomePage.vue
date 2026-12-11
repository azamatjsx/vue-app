<script setup lang="ts">
import { CounterValue } from "@/entities/counter";
import { IncrementButton } from "@/features/counter-increment";
</script>

<template>
  <section class="space-y-8">
    <div class="space-y-2">
      <h1 class="text-4xl font-extrabold tracking-tight text-secondary">Home</h1>
      <p class="text-muted">
        Vue 3 + Vite+ + Tailwind CSS v4, organised with Feature-Sliced Design.
      </p>
    </div>

    <div
      class="flex items-center justify-between rounded-card border border-border bg-card p-6 shadow-sm"
    >
      <CounterValue />
      <IncrementButton />
    </div>
  </section>
</template>
