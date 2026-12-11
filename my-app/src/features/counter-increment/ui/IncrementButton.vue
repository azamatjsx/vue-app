<script setup lang="ts">
import { useCounterStore } from "@/entities/counter";
import { BaseButton } from "@/shared/ui";

const counter = useCounterStore();
</script>

<template>
  <BaseButton @click="counter.increment()">
    <span aria-hidden="true">+</span>
    Increment
  </BaseButton>
</template>
