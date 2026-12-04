import { readGrid } from '../utils.ts'

const grid2d = await readGrid({ day: 3, test: false })
const TREE = '#'

function pt1() {
    return grid2d.reduce((count, row, rowIdx) => {
        for (const [p1Idx, p1] of row.entries()) {
            if (p1 !== TREE) continue

            for (let p2Idx = p1Idx + 1; p2Idx < row.length; p2Idx++) {
                const p2 = row[p2Idx]
                const side = p2Idx - p1Idx
                
                const bottomRow = grid2d[rowIdx + side] as string[] | undefined // bottomRow can be out of bounds
                
                const p3 = bottomRow?.[p1Idx]
                const p4 = bottomRow?.[p2Idx]

                if (![p2, p3, p4].every(v => v === TREE)) continue

                count++
            }
        }

        return count
    }, 0)
}

console.log('~~~~~~~~~~~~~ Result 1 ~~~~~~~~~~~~~')
console.log(pt1())

function pt2() {}


console.log('~~~~~~~~~~~~~ Result 2 ~~~~~~~~~~~~~')
console.log(pt2())