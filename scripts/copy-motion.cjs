const fs = require('node:fs');
const path = require('node:path');

const source = path.join(path.dirname(require.resolve('motion/package.json')), 'dist', 'motion.js');
const destination = path.join(__dirname, '..', 'assets', 'js', 'vendor', 'motion.js');
fs.mkdirSync(path.dirname(destination), { recursive: true });
fs.copyFileSync(source, destination);
