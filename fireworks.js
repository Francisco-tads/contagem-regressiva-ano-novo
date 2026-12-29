const canvas = document.querySelector('#fireworks')
const ctx = canvas.getContext('2d')

const COLORS = [
  [255, 92, 92],
  [255, 184, 77],
  [255, 230, 109],
  [109, 230, 149],
  [77, 183, 255],
  [199, 125, 255],
  [255, 121, 198],
]

const GRAVITY = 0.035
const FRICTION = 0.985
const MAX_PARTICLES_PER_BURST = 70
const MAX_PARTICLES_TOTAL = 600
const BURST_MIN_INTERVAL = 900
const BURST_MAX_INTERVAL = 2200

let particles = []
let lastTime = performance.now()

const randomBetween = (min, max) => Math.random() * (max - min) + min

const pickColor = () => COLORS[Math.floor(Math.random() * COLORS.length)]

const resizeCanvas = () => {
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
}

const createBurst = (x, y) => {
  const color = pickColor()
  const count = Math.floor(randomBetween(40, MAX_PARTICLES_PER_BURST))
  const speed = randomBetween(1.8, 3.6)

  for (let i = 0; i < count; i++) {
    if (particles.length >= MAX_PARTICLES_TOTAL) break
    const angle = (Math.PI * 2 * i) / count + randomBetween(-0.1, 0.1)
    const velocity = speed * randomBetween(0.7, 1.15)
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * velocity,
      vy: Math.sin(angle) * velocity,
      life: 1,
      decay: randomBetween(0.008, 0.018),
      color,
      size: randomBetween(1.2, 2.6),
    })
  }
}

const updateParticles = delta => {
  particles = particles.filter(p => p.life > 0)
  for (const p of particles) {
    p.x += p.vx * delta
    p.y += p.vy * delta
    p.vy += GRAVITY * delta
    p.vx *= FRICTION
    p.vy *= FRICTION
    p.life -= p.decay * delta
  }
}

const drawParticles = () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.globalCompositeOperation = 'lighter'
  for (const p of particles) {
    const [r, g, b] = p.color
    ctx.beginPath()
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.life})`
    ctx.shadowColor = `rgba(${r}, ${g}, ${b}, ${p.life})`
    ctx.shadowBlur = 8
    ctx.fill()
  }
  ctx.shadowBlur = 0
  ctx.globalCompositeOperation = 'source-over'
}

const scheduleBurst = () => {
  const x = randomBetween(canvas.width * 0.1, canvas.width * 0.9)
  const y = randomBetween(canvas.height * 0.08, canvas.height * 0.5)
  createBurst(x, y)
  setTimeout(scheduleBurst, randomBetween(BURST_MIN_INTERVAL, BURST_MAX_INTERVAL))
}

const animate = now => {
  const delta = Math.min((now - lastTime) / 16.7, 3)
  lastTime = now
  updateParticles(delta)
  drawParticles()
  requestAnimationFrame(animate)
}

window.addEventListener('resize', resizeCanvas)
resizeCanvas()
scheduleBurst()
requestAnimationFrame(animate)
