const path = require("path");
const fs = require("fs");

const input = fs
  .readFileSync(path.join(__dirname, "input.txt"), "utf8")
  .toString()
  .trim()

const waypoints = "roygbv".split('')
const waypoints2 = "oygbvr".split('')

const parse = (i) => i.split('')

const checkDistance = (program, path) => {
  console.log(program)
  let distance = 0
  while (program.length) {
    if(program[0] === path[0]) distance += 6
    else {
      while(program[0] !== path[0]) {
        distance++
        path.push(path.shift())
      }
    }
    program.shift()
  }
  return distance
}

const arrangeProgram = program => program.sort((a, b) => waypoints2.indexOf(b) - waypoints2.indexOf(a))

const part1 = checkDistance(parse(input), [...waypoints])
const part2 = checkDistance(arrangeProgram(parse(input)), waypoints)
console.log({part1, part2})