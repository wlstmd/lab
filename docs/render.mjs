import fs from 'node:fs/promises'

const COLUMNS = 4
const badge = (name) =>
  `    <td><img src="https://argo.wlstmd.cloud/api/badge?name=${name}&revision=false&showAppName=true" width="200px" /></td>`

const names = (await fs.readdir('apps'))
  .filter((file) => file.endsWith('.yml'))
  .map((file) => file.slice(0, -'.yml'.length))
  .sort()

const rows = []
for (let i = 0; i < names.length; i += COLUMNS) {
  rows.push(['  <tr>', ...names.slice(i, i + COLUMNS).map(badge), '  </tr>'].join('\n'))
}

const table = `<!-- SYNC_TABLE_START -->\n\n<table>\n${rows.join('\n')}\n</table>\n\n<!-- SYNC_TABLE_END -->`
const readme = await fs.readFile('README.md', 'utf-8')

await fs.writeFile(
  'README.md',
  readme.replace(/<!-- SYNC_TABLE_START -->[\s\S]*<!-- SYNC_TABLE_END -->/, () => table),
)
