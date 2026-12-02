import fs from 'fs';

const lines = fs.readFileSync('input.txt', 'utf8').trim().split(/\r?\n/);

const order = ['r', 'o', 'y', 'g', 'b', 'v']
let res = 0

const walk = (from: string, to: string) => {
  const a = order.indexOf(from)
  const b = order.indexOf(to)

  if (from === to) return order.length

  if (a <= b) {
    return b - a
  }

  return order.length - a + b
}

lines[0]
  .split('')
  .forEach((char, index, arr) => {
    if (index === 0) {
      return res += walk('r', char)
    }

    // if (index === arr.length - 1) return

    return res += walk(arr[index - 1], char)
  })

console.log(res)