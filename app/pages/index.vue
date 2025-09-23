<template>
  <div class="p-8">
    <h1 class="text-3xl font-bold mb-6">Nuxt 4 + SQLite Test</h1>

    <UButton class="mb-6">Button</UButton>

    <div class="bg-gray-100 p-4 rounded-lg">
      <h2 class="text-xl font-semibold mb-4">Database Test Results</h2>

      <div v-if="loading" class="text-blue-600">Loading users...</div>

      <div v-else-if="error" class="text-red-600">
        Error: {{ error }}
      </div>

      <div v-else>
        <p class="mb-2">Found {{ users.length }} users in the database:</p>
        <ul class="space-y-2">
          <li v-for="user in users" :key="user.id" class="bg-white p-2 rounded border">
            <strong>{{ user.name }}</strong> - {{ user.email }}
            <br>
            <small class="text-gray-500">Created: {{ new Date(user.createdAt).toLocaleString() }}</small>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'

const { data: users, pending: loading, error } = await useFetch('/api/users')

onMounted(() => {
  console.log('🚀 Component mounted successfully!')
  console.log('✅ Users data:', users.value)
  console.log('📊 Loading state:', loading.value)
  if (error.value) {
    console.log('❌ Error:', error.value)
  } else {
    console.log('✨ SQLite + Prisma + Nuxt setup working!')
  }
})
</script>