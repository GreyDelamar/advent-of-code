export { }

const inputFilePath = 'inputs/day01.txt'
const file = await Bun.file(inputFilePath).text()
const numbers = file.split('\n').filter(line => line.trim()).map(line => parseInt(line.trim(), 10))

const groups = numbers.reduce((acc, curr) => {
    const existing = acc.get(curr) ?? 0
    acc.set(curr, existing + 1)
    return acc
}, new Map<number, number>())

const mostCommonThree = [...groups].sort((a, b) => (b[1] - a[1])).slice(0,3)
const leastCommonThree = [...groups].sort((a, b) => (a[1] - b[1])).slice(0,3)


const result = mostCommonThree.reduce((acc, curr) => acc = acc * curr[0], 1)
const result2 = leastCommonThree.reduce((acc, curr) => acc = acc * curr[0], 1)


console.log('~~~~~~~~~~~~~ Result 1 ~~~~~~~~~~~~~')
console.log(result)
console.log('~~~~~~~~~~~~~ Result 2 ~~~~~~~~~~~~~')
console.log(result2)
