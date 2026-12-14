// Fill site/index.html with one entry per built deck and write it to <out>/index.html.
//   node site/build-index.mjs gh-pages
// A deck is a <YYYY-MM-DD>-<event>-presentation directory; its title comes from the
// `title:` line of its slides.md headmatter.
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const out = process.argv[2] ?? 'gh-pages'

// Nicer names for event slugs; anything else is title-cased from the directory name.
const EVENTS = {
  'jug-graz': 'Java User Group Graz',
  'devoxx-uk': 'DevoxxUK',
  'jnation': 'JNation',
  'offon-vienna': 'offon Meetup Vienna',
  'containerdays': 'ContainerDays',
  'jug-nuremberg': 'Java User Group Nuremberg',
  'devoxx-belgium': 'Devoxx Belgium',
  'amsterdam-jug': 'Amsterdam Java User Group',
  'dotnet-linz': '.NET Meetup Linz',
  'vienna-devops-security': 'Vienna DevOps & Security',
  'kcd-sofia': 'KCD Sofia',
  'learnkube-day-salt-lake-city': 'LearnKube Day Salt Lake City',
}

const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const fmtDate = iso => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' })
const unquote = s => s.replace(/^(["'])(.*)\1$/, '$2')

const decks = readdirSync('.', { withFileTypes: true })
  .filter(d => d.isDirectory() && /^\d{4}-\d{2}-\d{2}-/.test(d.name) && existsSync(join(out, d.name)))
  .map(d => {
    const [, date, slug] = d.name.match(/^(\d{4}-\d{2}-\d{2})-(.+?)(?:-presentation)?$/)
    const md = existsSync(join(d.name, 'slides.md')) ? readFileSync(join(d.name, 'slides.md'), 'utf8') : ''
    const title = unquote(md.match(/^title:\s*(.+?)\s*$/m)?.[1] ?? slug)
    const event = EVENTS[slug] ?? slug.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ')
    return { dir: d.name, date, title, event }
  })
  .sort((a, b) => b.date.localeCompare(a.date))

const items = decks.map(d => `      <li><a href="${d.dir}/">
        <span class="date">${esc(fmtDate(d.date))}</span>
        <span class="title">${esc(d.title)}</span>
        <span class="event">${esc(d.event)}</span>
      </a></li>`).join('\n')

writeFileSync(join(out, 'index.html'), readFileSync('site/index.html', 'utf8').replace('<!-- DECKS -->', items))
writeFileSync(join(out, '.nojekyll'), '')
console.log(`index: ${decks.length} decks`)
