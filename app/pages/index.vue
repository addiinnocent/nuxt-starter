<template>
  <UButton>Button</UButton>
</template>

//
<script lang="ts" setup>
import { ref, onMounted } from 'vue'

const message = ref('')
const mounted = ref(false)

onMounted(() => {
  console.log('🚀 onMounted is executing!')
  message.value = 'onMounted executed successfully!'
  mounted.value = true
})

</script>