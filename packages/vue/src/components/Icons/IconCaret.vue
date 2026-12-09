<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'IconCaret'
})
</script>
<template>
  <svg
    class="IconCaret IconBase"
    xmlns="http://www.w3.org/2000/svg"
    height="24px"
    viewBox="0 -960 960 960"
    width="24px"
    fill="currentColor"
  >
    <path d="m321-80-71-71 329-329-329-329 71-71 400 400L321-80Z" />
  </svg>
</template>
<style lang="scss">
@import '@explorer-1/common/src/scss/components/IconBase';
</style>
