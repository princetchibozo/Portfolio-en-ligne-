// Generate the contour lines at the viewport resolution.
const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
function landscape() {
  const w = canvas.clientWidth, h = canvas.clientHeight
  const ratio = Math.min(devicePixelRatio, 2)
  canvas.width = w * ratio
  canvas.height = h * ratio
  ctx.scale(ratio, ratio)
  ctx.lineWidth = .8
  for (let n = 0; n < 54; n++) {
    const t = n / 53
    ctx.beginPath()
    for (let x = 0; x <= w + 2; x += 2) {
      const u = x / w
      const y = .51 + t * .55 + .24*Math.sin(7*u - 1.6 + t*3)
        + .13*Math.sin(13*u - 1 - t*4) - .22*Math.exp(-90*(u-.82)**2)
      ctx.lineTo(x, y*h)
    }
    ctx.strokeStyle = 'rgba(255,101,42,' + (.37 - t*.31) + ')'
    ctx.stroke()
  }
}
new ResizeObserver(landscape).observe(canvas)

