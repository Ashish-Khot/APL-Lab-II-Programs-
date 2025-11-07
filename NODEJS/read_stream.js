const fs = require('fs');

// const readableStream = fs.createReadStream('demo.txt', 'utf8');
const readableStream = fs.createReadStream('output.txt', 'utf8');

readableStream.on('data', chunk => {
  console.log('Received Data:', chunk);
});

readableStream.on('end', () => {
  console.log('File End ');
});

readableStream.on('error', err => {
  console.error('Error:', err);
});
