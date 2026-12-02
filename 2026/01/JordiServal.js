const path = require("path");
const fs = require("fs");

const input = fs
  .readFileSync(path.join(__dirname, "input.txt"), "utf8")
  .toString()
  .trim()

const parse= (i) => i.split('\n').map(Number)

const countIds = ids => ids.reduce((acc, curr) => {
    if(!acc[curr]) acc[curr] = 0
    acc[curr]++
    return acc
  }, {})

const sliceMult = ids => ids.slice(0, 3)
    .reduce((acc, curr) => acc * parseInt(curr[0]), 1)

const mostCommon = ids => { 
  return sliceMult(Object.entries(countIds(ids))
    .sort(([,a],[,b]) => b-a))
}
const leastCommon = ids => { 
  return sliceMult(Object.entries(countIds(ids))
    .sort(([,a],[,b]) => a-b))
}

const part1 = mostCommon(parse(input))
const part2 = leastCommon(parse(input))
console.log({part1, part2})