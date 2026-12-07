// Regenerates assets/Joseph-Moramarco-Resume.pdf from resume.html.
// Optional convenience: opening resume.html and using the browser's
// "Print → Save as PDF" (margins: none) produces the same result.
// Usage: node tools/build-resume-pdf.js   (requires Playwright)
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const root = path.resolve(__dirname, '..');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.join(root, 'resume.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: path.join(root, 'assets', 'Joseph-Moramarco-Resume.pdf'),
    format: 'Letter',
    printBackground: true,
    preferCSSPageSize: true,
  });
  await browser.close();
  console.log('Wrote assets/Joseph-Moramarco-Resume.pdf');
})();
