const path = require("path");
const fs = require("fs");

const input = fs
  .readFileSync(path.join(__dirname, "input.txt"), "utf8")
  .toString()
  .trim()

const parse = i => i.split('\n').map(l => l.split('').map(x => x === '#'))

const checkSquares = map => {
  const width = map[0].length, height = map.length;
  let squares = 0;
  map.forEach((line, y) => {
    line.forEach((cell, x) => {
      if (cell) {
        for(let ax = x+1, ay = y+1; ax < width && ay < height; ax++ , ay++) {
          if(map[ay][ax] && map[y][ax] && map[ay][x]) {
            squares++
          }
        }
      }
    })
  })
  return squares
}

const checkRotatedSquares = map => {
  const width = map[0].length, height = map.length;
  let squares = 0;
  map.forEach((line, y) => {
    line.forEach((cell, x) => {
      if (cell) {
        for(let ax = x+1; ax < width; ax++) {
          for(let ay = y;ay < height; ay++) {
            if(map[ay][ax]) {
              const sideX = ax - x, sideY = ay-y
              if((
                map[y + sideX] &&
                map[y + sideX][x - sideY]) && 
              ( 
                map[ay + sideX] &&
                map[ay + sideX][ax - sideY])) {
                squares++
              }
            }
          }

        }
      }
    })
  })
  return squares
}

const part1 = checkSquares(parse(input))
const part2 = checkRotatedSquares(parse(input))
console.log({part1, part2})