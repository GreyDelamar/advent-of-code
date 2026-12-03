import { readFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

type ReadOptions = { day: number; test?: boolean }

function getInputPath({ day, test = false }: ReadOptions): string {
    const dir = dirname(resolve(process.argv[1] ?? ''))
    const file = `day${String(day).padStart(2, '0')}${test ? '_test' : ''}.txt`
    return resolve(dir, 'inputs', file)
}

export const readInput = async (opts: ReadOptions): Promise<string> =>
    (await readFile(getInputPath(opts), 'utf8')).trimEnd()

export const readLines = async (opts: ReadOptions): Promise<string[]> =>
    (await readInput(opts)).split('\n').map(l => l.trim()).filter(Boolean)

export const readNumbers = async (opts: ReadOptions): Promise<number[]> =>
    (await readLines(opts)).map(Number)

export const readGrid = async (opts: ReadOptions): Promise<string[][]> =>
    (await readLines(opts)).map(l => l.split(''))
