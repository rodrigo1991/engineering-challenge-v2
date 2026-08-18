const { readFile, writeFile } = require("node:fs/promises");
const path = require("path");

const DATA_PATH = path.join(__dirname, "../../../data/items.json");

async function readData() {
  const raw = await readFile(DATA_PATH);
  return JSON.parse(raw);
}

async function writeData(data) {
  await writeFile(DATA_PATH, JSON.stringify(data, null, 2));
  const raw = await readFile(DATA_PATH);
  return JSON.parse(raw);
}

module.exports = { readData, writeData };
