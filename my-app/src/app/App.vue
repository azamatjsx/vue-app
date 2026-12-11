<script setup lang="ts">
import { RouterView } from "vue-router";

import { AppHeader } from "@/widgets/header";
</script>

<template>
  <div class="min-h-screen bg-surface font-sans text-ink">
    <AppHeader />
    <main class="mx-auto max-w-3xl px-6 py-10">
      <RouterView />
    </main>
  </div>
</template>
