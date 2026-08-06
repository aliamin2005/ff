const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\aliab\\.gemini\\antigravity\\brain\\c0d9dcfc-fc10-46e1-a981-31759ae63107';
const destDir = path.join(__dirname, '..', 'public', 'images');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const files = fs.readdirSync(srcDir);

const mapping = {
  'nile_cruise_hero': 'nile_cruise_hero.jpg',
  'dahabiya_sailing': 'dahabiya_sailing.jpg',
  'cairo_pyramids': 'cairo_pyramids.jpg',
  'luxor_karnak': 'luxor_karnak.jpg',
  'aswan_philae': 'aswan_philae.jpg',
  'hurghada_resort': 'hurghada_resort.jpg'
};

for (const [key, outName] of Object.entries(mapping)) {
  const match = files.find(f => f.startsWith(key) && f.endsWith('.jpg'));
  if (match) {
    const srcPath = path.join(srcDir, match);
    const destPath = path.join(destDir, outName);
    fs.copyFileSync(srcPath, destPath);
    console.log(`Successfully copied ${match} (${fs.statSync(srcPath).size} bytes) -> ${outName}`);
  }
}
