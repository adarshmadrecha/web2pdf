<template>
  <div class="container">
    <header-section />
    <GlobalIndices />
    <div class="page-break"></div>
    <content-section />
    <div class="page-break"></div>
    <footer-section />

    <div class="controls">
      <button @click="generatePDF">Generate PDF</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import HeaderSection from './sections/HeaderSection.vue';
import GlobalIndices from './sections/GlobalIndices.vue';
import ContentSection from './sections/ContentSection.vue';
import FooterSection from './sections/FooterSection.vue';


const generatePDF = async () => {
  try {
    const response = await fetch('/generate-pdf', {
      method: 'POST',
    });

    if (response.ok) {
      alert('PDF generated successfully! Check the dist folder.');
    } else {
      alert('Failed to generate PDF');
    }
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('Error generating PDF');
  }
};
</script>

<style scoped>
.controls {
  margin-top: 30px;
  padding: 20px;
  background-color: #f5f5f5;
  border-radius: 4px;
  text-align: center;
}

button {
  background-color: #4CAF50;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}

button:hover {
  background-color: #45a049;
}
</style>