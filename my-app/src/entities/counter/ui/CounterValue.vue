<script setup lang="ts">
import { useCounterStore } from "../model/counter";

const counter = useCounterStore();
</script>

<template>
  <div class="flex items-baseline gap-3">
    <span class="font-mono text-5xl font-bold text-primary" data-testid="counter-value">
      {{ counter.count }}
    </span>
    <span class="text-sm text-muted">× 2 = {{ counter.doubleCount }}</span>
  </div>
</template>
