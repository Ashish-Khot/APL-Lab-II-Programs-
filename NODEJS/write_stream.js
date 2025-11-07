const fs = require('fs');

const writableStream = fs.createWriteStream('output.txt');

writableStream.write('Hello, ');
writableStream.write('this is a stream example ');
writableStream.end(); 

writableStream.on('finish', () => {
  console.log('Data successfully written to file!');
});
