const fs = require('fs');
const readline = require('readline');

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

async function processLargeFile(fileName) {
  const fileStream = fs.createReadStream(fileName, { encoding: 'utf8' });
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  let count = 0;
  let sum = 0;
  let min = null;
  let max = null;

  for await (const line of rl) {
    const text = line.trim();
    if (text === '') {
      continue;
    }
    const num = Number(text);
    if (Number.isNaN(num)) {
      continue;
    }

    count++;
    sum += num;
    if (min === null || num < min) {
      min = num;
    }
    if (max === null || num > max) {
      max = num;
    }
  }

  console.log('count:', count);
  console.log('sum:', sum);
  console.log('min:', min);
  console.log('max:', max);
}

async function main() {
  const fileName = 'data.txt';
  const count = 10000;
  await createDemoFile(fileName, count);
  await processLargeFile(fileName);
}

if (require.main === module) {
  main();
}

module.exports = { createDemoFile, processLargeFile };
