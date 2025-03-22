<template>
  <header class="header">
    <h1>Web2PDF Sample Document</h1>
    <div class="header-meta">
      <p>Generated on: {{ currentDate }}</p>
      <p>Document ID: {{ documentId }}</p>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue';

// Get current date in a readable format
const currentDate = ref(new Date().toLocaleDateString('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric'
}));

// Generate a random document ID
const documentId = ref(Math.random().toString(36).substring(2, 10).toUpperCase());
</script>

<style scoped>
.header {
  padding: 20px;
  background-color: #f8f9fa;
  border-bottom: 1px solid #ddd;
  margin-bottom: 20px;
}

h1 {
  color: #2c3e50;
  margin-bottom: 20px;
}

.header-meta {
  display: flex;
  justify-content: space-between;
  color: #6c757d;
  font-size: 0.9rem;
}
</style>