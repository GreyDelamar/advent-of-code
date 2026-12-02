export { }

const inputFilePath = 'inputs/day02_test.txt'
const file = await Bun.file(inputFilePath).text()
const instructions = file.split('\n').filter(line => line.trim()).flatMap(v => v.split(''))

const pattern = 'roygbv'

function distanceFinder(instructions: string[]) {
    let currentPos = 0
    let wraps = 0
    
    for (const char of instructions) {
        const nextPos = pattern.indexOf(char)
        if (nextPos <= currentPos) wraps++
        currentPos = nextPos
    }
    
    return wraps * pattern.length + currentPos
}


console.log('~~~~~~~~~~~~~ Result 1 ~~~~~~~~~~~~~')
console.log(distanceFinder(instructions))


const weights: Record<string, number> = {
    r: 6,
    v: 5,
    b: 4,
    g: 3,
    y: 2,
    o: 1
}

const sortedInstructions = instructions.sort((a,b) => weights[b] - weights[a])
    

console.log('~~~~~~~~~~~~~ Result 2 ~~~~~~~~~~~~~')
console.log(distanceFinder(sortedInstructions))
