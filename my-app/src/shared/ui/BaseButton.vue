<script setup lang="ts">
withDefaults(defineProps<{ type?: "button" | "submit" | "reset" }>(), {
  type: "button",
});
</script>

<template>
  <button
    :type="type"
    class="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95"
  >
    <slot />
  </button>
</template>
