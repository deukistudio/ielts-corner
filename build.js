const fs = require('fs');
const path = require('path');

const root = __dirname;
const output = path.join(root, 'dist');
const publicFiles = ['index.html', 'styles.css', 'app.js', 'practice-book-art.svg', 'progress-sunflowers.png'];

fs.mkdirSync(output, { recursive: true });
publicFiles.forEach((file) => {
  fs.copyFileSync(path.join(root, file), path.join(output, file));
});
