<script setup lang="ts">
const layers = ["app", "pages", "widgets", "features", "entities", "shared"] as const;
</script>

<template>
  <section class="space-y-6">
    <h1 class="text-4xl font-extrabold tracking-tight text-secondary">About</h1>
    <p class="text-muted">
      Each layer may import only from the layers below it, and every slice exposes a public API
      through its <code class="font-mono text-ink">index.ts</code>.
    </p>
    <ol class="space-y-2">
      <li
        v-for="(layer, i) in layers"
        :key="layer"
        class="flex items-center gap-3 rounded-card border border-border bg-card px-4 py-3"
      >
        <span
          class="flex size-7 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary"
        >
          {{ i + 1 }}
        </span>
        <span class="font-mono">{{ layer }}/</span>
      </li>
    </ol>
  </section>
</template>
