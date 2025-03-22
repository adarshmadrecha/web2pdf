import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import express from 'express';
import fs from 'fs';

// Get the directory name for the current module
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Set up Express server to serve the files
const app = express();
const PORT = 3000;

// Serve static files from the dist directory
app.use(express.static(path.join(__dirname, 'dist')));

// Start the server
const server = app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    generatePDF();
});

async function generatePDF() {
    try {
        // Launch a headless browser
        const browser = await puppeteer.launch({
            headless: 'new',
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
        const page = await browser.newPage();

        // Set viewport size
        await page.setViewport({
            width: 1200,
            height: 800
        });

        // Load the HTML from the local server
        const url = `http://localhost:${PORT}`;
        console.log(`Loading HTML from: ${url}`);

        await page.goto(url, {
            waitUntil: 'networkidle0',
            timeout: 60000
        });

        // Wait for Vue to render the content
        await page.waitForTimeout(2000);

        // Create the PDF
        const pdfPath = path.join(__dirname, 'dist', 'output.pdf');

        await page.pdf({
            path: pdfPath,
            format: 'A4',
            printBackground: true,
            margin: {
                top: '20px',
                bottom: '20px',
                left: '20px',
                right: '20px'
            }
        });

        await browser.close();
        console.log(`PDF generated at: ${pdfPath}`);

        // Close the server after generating the PDF
        server.close(() => {
            console.log('Server closed');
        });
    } catch (error) {
        console.error('Error generating PDF:', error);
        server.close(() => {
            console.log('Server closed due to error');
        });
    }
}