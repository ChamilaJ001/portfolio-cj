// Makes responsive WebP copies of the project screenshots: public/projects/<name>.jpg →
// <name>-720.webp and <name>-1440.webp. Runs before every build (npm "prebuild"); only
// regenerates files that are missing or older than their source.
import { readdir, stat } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'

const dir = 'public/projects'
const widths = [720, 1440]
const isSource = (f) => /\.(jpe?g|png)$/i.test(f)

const files = (await readdir(dir)).filter(isSource)
let made = 0
for (const file of files) {
  const src = join(dir, file)
  const srcTime = (await stat(src)).mtimeMs
  for (const w of widths) {
    const out = join(dir, file.replace(/\.(jpe?g|png)$/i, `-${w}.webp`))
    const outTime = await stat(out).then((s) => s.mtimeMs, () => 0)
    if (outTime > srcTime) continue
    await sharp(src).resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(out)
    made++
  }
}
console.log(`images: ${files.length} screenshots, ${made} WebP files written`)
