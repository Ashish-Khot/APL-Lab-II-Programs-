const fs = require('fs');


const readable = fs.createReadStream('demo.txt');
const writable = fs.createWriteStream('output.txt');


readable.pipe(writable);

writable.on('finish', () => {
  console.log('Completed writing file .');
});

readable.on('error', (err) => {
  console.error('Error while reading:', err.toString());
});

writable.on('error', (err) => {
  console.error('Error while writing:', err);
});
