# Web2PDF Converter

A simple project that converts HTML to PDF files using Vue 3 and Puppeteer.

## Features

- HTML to PDF conversion using Puppeteer
- Vue 3 frontend with Vite for fast development
- Support for page breaks using CSS class
- Node.js backend for PDF generation
- Bun as the package manager

## Project Structure

```
web2pdf/
├── dist/               # Build output folder
├── src/                # Source code
│   ├── sections/       # Vue components for document sections
│   │   ├── HeaderSection.vue
│   │   ├── ContentSection.vue
│   │   └── FooterSection.vue
│   ├── App.vue         # Main Vue component
│   ├── main.js         # Vue entry point
│   └── style.css       # Global styles
├── package.json        # Dependencies
├── vite.config.js      # Vite configuration
├── server.js           # Node.js server for PDF generation
└── README.md           # Project documentation
```

## Installation

1. Make sure you have [Bun](https://bun.sh/) installed
2. Clone this repository
3. Install dependencies:

```bash
bun install
```

## Development

Run the development server:

```bash
bun run dev
```

This will start the Vite development server at http://localhost:5173.

## Building for Production

Build the project:

```bash
bun run build
```

This will generate the production-ready files in the `dist` directory.

## Generating PDF

1. Build the project first:

```bash
bun run build
```

2. Start the server:

```bash
bun run serve
```

3. Open http://localhost:3000 in your browser
4. Click the "Generate PDF" button
5. Check the `dist` folder for the generated PDF file

## Page Breaks

To add a page break in your document, use the `.page-break` CSS class:

```html
<div class="page-break"></div>
```

This will be respected in the generated PDF.

## License

MIT
