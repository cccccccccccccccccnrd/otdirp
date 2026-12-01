const scrolls = document.querySelectorAll('.s')

o.addEventListener('wheel', (event) => {
  event.preventDefault()
  scrolls.forEach((s) => s.scrollTop += event.deltaY)
})

async function f (url) {
  const response = await fetch(url)
  return await response.json()
}

// fingerprints: the TikTok one (31.png, the one with the santa emoji) shows first and stays.
// Space steps to the next one. After 10s without scrolling they cycle on their own; scrolling stops that.
const TIKTOK = '31.png'
const IDLE = 10000
const STEP = 2000

async function archive () {
  const r = await f('/archive')
  let count = Math.max(0, r.indexOf(TIKTOK))
  let cycling = null
  let idle = null

  const show = () => (c.src = `/archive/${r[count]}`)
  const next = () => {
    count = (count + 1) % r.length
    show()
  }
  const stop = () => {
    clearInterval(cycling)
    cycling = null
  }
  const wait = () => {
    clearTimeout(idle)
    idle = setTimeout(() => {
      next()
      cycling = setInterval(next, STEP)
    }, IDLE)
  }
  const active = () => {
    stop()
    wait()
  }

  show()
  wait()

  window.addEventListener('keydown', (event) => {
    if (event.code !== 'Space') return
    event.preventDefault()
    active()
    next()
  })
  window.addEventListener('wheel', active, { passive: true })
  window.addEventListener('touchmove', active, { passive: true })
  scrolls.forEach((s) => s.addEventListener('scroll', active, { passive: true }))
}

async function context () {
  const r = await f('/context')
  console.log(r)
  r.map((w) => {
    console.log(w)
    const img = document.createElement('img')
    img.src = `/context/${w}`
    if (w.split('.')[0].endsWith('-i')) {
      img.style.filter = 'invert(1)'
    }
    m.appendChild(img)
  })
}

async function rename () {
  const ts = ['Materiality', 'Narratives', 'Pixels']
  let count = 0
  setInterval(() => {
    t.innerText = ts[count]
    console.log(count, ts[count])
    count === ts.length - 1 ? (count = 0) : count++
  }, 5000)
}

context()
archive()
rename()

console.log(`%cOn the Difference in Rendering ::: (2022)`, 'padding: 0.5em; color: white; font-size: 2em;')
