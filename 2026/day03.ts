import { readGrid } from '../utils.ts'

const grid2d = await readGrid({ day: 3, test: false })
const flatGrid = grid2d.flat()

const TREE = '#'
const COLS = grid2d[0].length
const ROWS = grid2d.length

let count = 0

// skip the last row
for (let TL = 0; TL < flatGrid.length - 1; TL++) {
    const currRow = Math.floor(TL / COLS)
    
    const curr = flatGrid[TL];
    if (curr !== TREE) continue
    
    for (let TR = TL + 1; TR < flatGrid.length; TR++) {
        // break if we aren't on the same row anymore
        if (TR >= ((currRow + 1) * COLS)) break

        const search = flatGrid[TR];
        if (search !== TREE) continue

        const side = TR - TL
        
        // no enough rows remaining 
        if (currRow + side >= ROWS) break

        const BL = TL + (side * COLS)
        if (flatGrid[BL] !== TREE) continue

        const BR = BL + side
        if (flatGrid[BR] !== TREE) continue

        count++
    }
}


console.log('~~~~~~~~~~~~~ Result 1 ~~~~~~~~~~~~~')
console.log(count)
