const options = [
  'Snowball fight',
  'Santa Claus',
  'Santa is real',
  'Dead realtive',
  'Wrong S.O.',
  'Ice skating',
  'Small town v big city',
  'They go to a bakery',
  'Cookie baking / decorating',
  'Royalty',
  'Nosy neighbor / parents',
  'Sudden snowfall',
  'Caroling',
  'Decorating the tree',
  "Someone doesn't like xmas",
  'Office romance',
  'Small town Xmas festival',
  'Almost kiss',
  'Old flame',
  'Xmas ghost',
  'Fake dating',
  'Someone says they look in love',
  'Save a family business',
  'Fixing the family home',
  'Xmas fundraiser',
  'C-List celebrity',
  'Rediscovers love of xmas',
  'Just got back home',
  'Xmas song rock cover',
  'Festive montage',
  'Toxic ex returns',
  'Enemies to lovers',
  'Drama from misunderstanding',
  'Cute older couple',
  'Main character is a workaholic',
  'Character guesses they did',
  'Quirky character gives advice',
  'Kid ships couple',
  'Child wise beyond years',
  "Actor you can't place",
  'Identity reveal',
]

const generateRandomList = () => {
  const randomItems = []
  for (let i = 0; i < 24; i++) {
    const randomIndex = Math.floor(Math.random() * options.length)
    if (randomItems.includes(options[randomIndex])) {
      i--
      continue
    }
    randomItems.push(options[randomIndex])
  }
  randomItems.push(randomItems[12])
  randomItems[12] = 'They kiss (Free Space)'
  return randomItems
}

let items = []
let selected = [] // indexes into items

function saveCard() {
  const card = encodeURIComponent(JSON.stringify({ items, selected }))
  document.cookie = `card=${card}; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`
}

function loadCard() {
  const cookie = document.cookie.split('; ').find((c) => c.startsWith('card='))
  if (!cookie) return false
  const card = JSON.parse(decodeURIComponent(cookie.slice('card='.length)))
  items = card.items
  selected = card.selected
  return true
}

function toggleSelected(index) {
  const item = document.querySelector(`.grid__item[key='${index}']`)
  item.classList.toggle('selected')
  selected = selected.includes(index)
    ? selected.filter((i) => i !== index)
    : [...selected, index]
  saveCard()
}

function newCard() {
  items = generateRandomList()
  selected = [12] // free space
  saveCard()
  generateListHtml()
}

function generateListHtml() {
  const existingMainElement = document.querySelector('main')
  const main = existingMainElement || document.createElement('main')
  main.innerHTML = `
    <h1>Xmas Movie Bingo</h1>
    <div class='grid'>
      ${items.map((item, i) => `
        <div
          key=${i}
          class='grid__item ${selected.includes(i) ? 'selected' : ''}'
          onclick='toggleSelected(${i})'
        >
          ${item}
        </div>
      `).join('')}
    </div>
    <div class='reroll' onclick='newCard()'>Reroll card</div>
  `
  document.body.appendChild(main)
}

window.onload = () => {
  if (loadCard()) {
    generateListHtml()
  } else {
    newCard()
  }
}