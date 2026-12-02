const path = require("path");
const fs = require("fs");

const input = fs
  .readFileSync(path.join(__dirname, "input.txt"), "utf8")
  .toString()
  .trim()

const parse= (i) => i.split('\n').map(l => {
  l = l.replace(':', '').replace('-', ' ')
  const [min, max, char, password] = l.split(' ')
  return {min: parseInt(min), max: parseInt(max), char, password: password.split('')}
})

const checkPasswords = lines => {
  return lines.filter(({min, max, char, password}) => {
    const count = password.filter(c => c === char).length
    return min <= count && count <= max
  }).length
}

const checkNewPasswords = lines => {
  return lines.filter(({min, max, char, password}) => (password[min] === char) !== (password[max] === char)).length
}

const part1 = checkPasswords(parse(input))
const part2 = checkNewPasswords(parse(input))
console.log({part1, part2})