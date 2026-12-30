// Scene coordinates are in the native engraving's pixels.
const blue = '#233fb5'
const paper = '#fffcf6'
const clamp = value => Math.max(0, Math.min(1, value))
function progress(time, start, duration) {
  const t = clamp((time - start) / duration)
  return t * t * (3 - 2 * t)
}

function drawPart(ctx, image, path) {
  ctx.save()
  ctx.clip(path)
  ctx.drawImage(image, 0, 0)
  ctx.restore()
}

function line(ctx, points, fill) {
  ctx.beginPath()
  points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))
  if (fill) {
    ctx.closePath()
    ctx.fillStyle = fill
    ctx.fill()
  }
  ctx.stroke()
}

// Project a curved leaf turning about the spine. The fore edge has a
// longer arc than the gutter, and the sheets trail the rigid cover.
function leaf(ctx, amount, cover) {
  const angle = amount * Math.PI
  const side = Math.cos(angle)
  const lift = Math.sin(angle)
  const point = (u, v) => {
    const radius = ((side > 0 ? 161 : 177) + 46 * v) * u
    const curl = cover ? 0 : Math.sin(u * Math.PI) * lift * 24
    const z = lift * radius + curl
    const depth = 1 + (v - .5) * .07 + z / 2200
    return [
      315 + 24 * v + (radius * side - z * .09) * depth,
      269 + 153 * v - (51 - 19 * v) * u - z * .91,
    ]
  }
  const curve = (v, backwards = false, from = 0, to = 1) =>
    Array.from({ length: 15 }, (_, i) => point(from + (to - from) * (backwards ? 14 - i : i) / 14, v))
  if (cover && side > 0) {
    ctx.lineWidth = 2
    ctx.save()
    for (let edge = 1; edge <= 5; edge++) {
      ctx.translate(0, -3)
      line(ctx, [...curve(0), ...curve(1, true)], edge === 1 ? blue : paper)
    }
    ctx.restore()
  }
  ctx.lineWidth = cover ? 4 : 1.5
  line(ctx, [...curve(0), ...curve(1, true)], cover && side > 0 ? blue : paper)
  ctx.lineWidth = 1.25
  if (cover && side > 0) {
    ctx.strokeStyle = paper
    line(ctx, [...curve(.055, false, .065, .94), ...curve(.945, true, .065, .94), point(.065, .055)])
    line(ctx, [.35,.5,.65,.5,.35].map((u,i) => point(u,[.5,.32,.5,.68,.5][i])))
    ctx.strokeStyle = blue
  } else {
    for (let i = 1; i <= 11; i++) line(ctx, curve(i / 12, false, .1, i % 4 ? .9 : .54))
  }
}

export function bookScene(ctx, image) {
  const cloud = new Path2D('M115 452 Q204 409 266 429 L300 430 L315 446 L361 446 L372 425 Q422 422 503 458 V570 H115Z')
  const pages = new Path2D('M47 438L47 403L93 242L136 206L435 206L500 242L575 394L575 422L399 424L370 425L361 446L315 446L300 430L252 421L205 425Z')
  const cards = [
    ['M105 62L251 18L288 128L144 178Z', 197, 98],
    ['M317 151L338 63L449 51L440 140Z', 383, 102],
    ['M466 194L502 110L601 131L566 217Z', 530, 161],
  ].map(([d, x, y]) => ({ path: new Path2D(d), x, y }))
  const arrows = [
    new Path2D('M66 110H127V244H66Z'),
    new Path2D('M276 68H330V103H276Z'),
    new Path2D('M448 94H495V136H448Z'),
  ]
  const sparks = new Path2D('M17 243H56L83 269L63 316H17Z M514 234H590V319H538Z')
  return ms => {
    ctx.clearRect(0, 0, 620, 583)
    ctx.strokeStyle = blue
    ctx.save()
    const appear = progress(ms, 0, 680)
    ctx.translate(-75 * (1 - appear), 87 * (1 - appear))
    ctx.globalAlpha = appear
    if (ms < 2150) {
      ctx.save()
      ctx.globalAlpha *= 1 - progress(ms, 1830, 320)
      ctx.lineWidth = 1.7
      ctx.fillStyle = paper
      const crown = new Path2D('M180 472 Q201 406 259 427 C283 375 340 391 349 414 Q407 388 429 454')
      ctx.fill(crown)
      ctx.stroke(crown)
      for (let j = 0; j < 8; j++) {
        ctx.stroke(new Path2D(`M${262+j*4} 431 q5 -33 48 -30 M${336+j*3} 438 q6 -31 45 -30`))
      }
      ctx.restore()
    }
    drawPart(ctx, image, cloud)
    ctx.restore()

    const landing = progress(ms, 435, 710)
    if (!landing) return
    ctx.save()
    ctx.globalAlpha = landing
    const opening = progress(ms, 1090, 970)
    const bounce = 23 * (1 - opening) + Math.sin(Math.PI * progress(ms, 1145, 260)) * 7
    ctx.translate(-110 * (1 - opening), -177 * (1 - landing) + bounce)

    // The lower pages and the spine stay on the cloud throughout the turn.
    if (opening < .8) {
      ctx.save()
      ctx.globalAlpha *= 1 - progress(ms, 1480, 235)
      leaf(ctx, 0, true)
      ctx.restore()
    }
    if (opening > .25) {
      ctx.save()
      ctx.globalAlpha *= progress(ms, 1440, 220)
      // Keep the hinge still. The left page becomes visible only as
      // the turning cover approaches the desk.
      if (opening < 1) {
        ctx.save()
        ctx.clip(new Path2D('M315 254L341 450H590V190H315Z'))
        drawPart(ctx, image, pages)
        ctx.restore()
        ctx.globalAlpha *= progress(ms, 1740, 239)
        ctx.clip(new Path2D('M315 254L342 450H30V190H315Z'))
      }
      drawPart(ctx, image, pages)
      ctx.restore()
    }
    if (opening >= .5 && opening < 1) leaf(ctx, opening, true)
    for (let i = 0; i < 4; i++) {
      const p = progress(ms, 1200 + i * 108, 978)
      if (p > 0 && p < 1) {
        ctx.save()
        ctx.globalAlpha *= Math.min(1, 8 * p, 9 * (1 - p))
        leaf(ctx, p, false)
        ctx.restore()
      }
    }
    // Cover goes on top of the closed book.
    if (opening > 0 && opening < .5) leaf(ctx, opening, true)
    ctx.restore()

    ctx.save()
    ctx.globalAlpha = progress(ms, 2280, 250)
    drawPart(ctx, image, sparks)
    ctx.restore()
    cards.forEach(({ path, x, y }, i) => {
      const start = 2350 + 445 * i
      const p = progress(ms, start, 640)
      if (!p) return
      const scale = .22 + .78 * p + .09 * Math.sin(p * Math.PI)
      ctx.save()
      ctx.globalAlpha = clamp(p * 2)
      ctx.translate((1 - p) * 315 + x * p, (1 - p) * 256 + y * p - 39 * Math.sin(p * Math.PI))
      ctx.rotate((i - 1) * .45 * (1 - p))
      ctx.scale(scale, scale)
      ctx.translate(-x, -y)
      drawPart(ctx, image, path)
      ctx.restore()
      ctx.save()
      ctx.globalAlpha = progress(ms, start + 360, 280)
      drawPart(ctx, image, arrows[i])
      ctx.restore()
    })
  }
}

export function headsetScene(ctx, image) {
  const stand = new Path2D('M204 102Q202 78 274 79L283 101L231 104V475H380V589H87V500L107 483H163V463H209V104Z')
  const headset = new Path2D('M40 18H402V438H238V390L235 362V267L251 184L272 101L285 100L273 76L211 80L202 87L203 104H174L183 187L206 268V378L174 400H154V419H104V395H40Z')
  const leftPad = new Path2D('M65 292Q70 249 108 246L125 232Q179 192 207 280L206 356Q185 390 124 388Q64 377 65 292Z')
  const journal = new Path2D('M410 375H820V615H410Z')
  const cord = new Path2D('M0 402H151V482H92V598H0Z')
  return ms => {
    ctx.clearRect(0, 0, 820, 615)
    const rise = progress(ms, 0, 740)
    ctx.save()
    ctx.translate(0, 60 * (1 - rise))
    ctx.globalAlpha = rise
    drawPart(ctx, image, stand)
    ctx.restore()

    const drop = progress(ms, 510, 1160)
    const swing = Math.sin((ms - 1670) * .012) * (1 - progress(ms, 1670, 850))
    const offset = 285 * (1 - drop)
    const y = -107 * (1 - drop) + (drop === 1 ? 5 * swing : 0)
    const angle = (1 - drop) * .19 + (drop === 1 ? .031 * swing : 0)
    if (drop > 0) {
      ctx.save()
      ctx.translate(221 + offset, 84 + y)
      ctx.rotate(angle)
      ctx.translate(-221, -84)
      ctx.globalAlpha = clamp(drop * 3)
      // Continue the band behind the saddle while the two are apart.
      if (drop < 1) {
        ctx.save()
        ctx.strokeStyle = blue
        ctx.lineWidth = 1.4
        for (let j = 0; j < 12; j++) {
          ctx.stroke(new Path2D(`M182 ${92+j} Q233 ${63+j} 277 ${90+j}`))
        }
        ctx.restore()
      }
      ctx.save()
      ctx.globalCompositeOperation = 'multiply'
      drawPart(ctx, image, headset)
      ctx.restore()
      // The near ear pad is opaque as it passes in front of the stand.
      if (drop < 1) drawPart(ctx, image, leftPad)
      ctx.restore()
      const settle = progress(ms, 1670, 810)
      if (settle < 1) {
        const endX = 221 + offset - 90 * Math.cos(angle) - 321 * Math.sin(angle)
        const endY = 84 + y - 90 * Math.sin(angle) + 321 * Math.cos(angle)
        ctx.save()
        ctx.globalAlpha = clamp(drop * 3) * (1 - settle)
        ctx.lineWidth = 4
        ctx.strokeStyle = blue
        ctx.beginPath()
        ctx.moveTo(endX, endY)
        ctx.bezierCurveTo(endX, endY + 90, 4 + offset, 484, 29 + offset, 522)
        ctx.bezierCurveTo(34 + offset, 544, 143 + offset, 556, 29 + offset, 569)
        ctx.stroke()
        ctx.restore()
      }
      ctx.save()
      ctx.globalAlpha = settle
      ctx.globalCompositeOperation = 'multiply'
      drawPart(ctx, image, cord)
      ctx.restore()
    }
    const slide = progress(ms, 1570, 930)
    ctx.save()
    ctx.globalAlpha = slide
    ctx.translate(192 * (1 - slide), 17 * (1 - slide))
    drawPart(ctx, image, journal)
    ctx.restore()
  }
}
