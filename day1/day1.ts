import fs from "fs";

const lines = fs.readFileSync('input.txt', 'utf8').trim().split(/\r?\n/);
const m = new Map<number, number>()

for (const line of lines) {
  const cur = +line;

  m.set(cur, (m.get(cur) ?? 0) + 1);
}

const sorted = new Map([...m].sort(([, a], [, b]) => b - a));
const sortedAsArr = [...sorted.keys()]

const top = sortedAsArr
  .slice(0, 3)
  .reduce((acc, num) => acc * num, 1);

const bottom = [...sorted.keys()]
  .slice(sortedAsArr.length - 3, sortedAsArr.length)
  .reduce((acc, num) => acc * num, 1);

console.log(top, bottom)