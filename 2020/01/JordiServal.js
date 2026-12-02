const path = require("path");
const fs = require("fs");

const input = fs
  .readFileSync(path.join(__dirname, "input.txt"), "utf8")
  .toString()
  .trim()

const parse= (i) => i.split('\n').map(Number)

const getPair = numbers => {
  do {
    const currentVal = numbers.shift()
    for(let val of numbers) {
      if(val + currentVal === 2020) 
        return currentVal * val
    }
  } while (numbers.length)
}

const getTrio = numbers => {
  do {
    const first = numbers.shift()
    const secNum = [...numbers]
    do {
      const second = secNum.shift()
      const thirdNum = [...secNum]
      do {
        const third = thirdNum.shift()
        if(first + second + third === 2020) {
          return first * second * third
        }
      } while (thirdNum.length)
    } while (secNum.length)
  } while (numbers.length)
}

const part1 = getPair(parse(input))
const part2 = getTrio(parse(input))
console.log({part1, part2})