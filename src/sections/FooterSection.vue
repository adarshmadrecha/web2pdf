<template>
  <footer class="footer">
    <div class="footer-content">
      <p class="copyright">© {{ currentYear }} Web2PDF Sample Application</p>
      <p class="page-info">Page 3 of 3</p>
    </div>
    <div class="footer-note">
      <p>This document was generated using the Web2PDF converter application.</p>
      <p>For more information, visit <a href="#">example.com/web2pdf</a></p>
    </div>
  </footer>
</template>

<script setup>
// Get current year for copyright
const currentYear = new Date().getFullYear();
</script>

<style scoped>
.footer {
  margin-top: 40px;
  padding-top: 20px;
  border-top: 1px solid #ddd;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
  color: #6c757d;
  font-size: 0.9rem;
}

.footer-note {
  font-size: 0.8rem;
  text-align: center;
  color: #6c757d;
  margin-top: 20px;
}

.footer-note p {
  margin: 5px 0;
}

a {
  color: #007bff;
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}
</style>