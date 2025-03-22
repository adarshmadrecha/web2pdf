<template>
  <section class="content">
    <h2>Sample Content</h2>

    <div class="article">
      <h3>Introduction to HTML to PDF Conversion</h3>
      <p>This is a sample document showing how HTML can be converted to PDF with proper page breaks.
         The PDF generation respects the page-break CSS class, allowing you to control where new pages begin.</p>

      <h3>Benefits of HTML to PDF Conversion</h3>
      <ul>
        <li>Maintain consistent formatting across all documents</li>
        <li>Generate reports dynamically from web applications</li>
        <li>Create printable documents programmatically</li>
        <li>Leverage web technologies for document generation</li>
      </ul>

      <div class="image-placeholder">
        <div class="placeholder-text">[ Sample Image ]</div>
      </div>

      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam eget felis eget nunc lobortis mattis aliquam faucibus.
         Viverra adipiscing at in tellus integer feugiat scelerisque varius morbi. Dolor magna eget est lorem ipsum dolor sit.</p>

      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
         Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
    </div>
  </section>
</template>

<script setup>
// Content section component
</script>

<style scoped>
.content {
  margin-bottom: 30px;
}

h2 {
  color: #2c3e50;
  margin-bottom: 20px;
  border-bottom: 2px solid #eee;
  padding-bottom: 10px;
}

.article {
  font-size: 1rem;
  line-height: 1.6;
}

h3 {
  margin-top: 25px;
  color: #343a40;
}

ul {
  margin: 20px 0;
}

li {
  margin-bottom: 8px;
}

.image-placeholder {
  background-color: #f1f1f1;
  border: 1px dashed #ccc;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 20px 0;
}

.placeholder-text {
  color: #777;
  font-style: italic;
}
</style>