const fs = require('fs');

function createDemoFile(fileName, count) {
  return new Promise((resolve, reject) => {
    const stream = fs.createWriteStream(fileName, { encoding: 'utf8' });
    stream.on('error', reject);
    stream.on('finish', resolve);

    for (let i = 0; i < count; i++) {
      const n = Math.floor(Math.random() * 100000);
      stream.write(String(n));
      if (i < count - 1) {
        stream.write('\n');
      }
    }

    stream.end();
  });
}

module.exports = { createDemoFile };
