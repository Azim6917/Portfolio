// Coordinates follow the original print sizes. Keep the pen on each object
// long enough for its contours to resolve before starting the next one.
function turn(x, y) {
  return (Math.atan2(y, x) / (2 * Math.PI) + 1.25) % 1
}

// The plane's dotted route crosses the timing map behind the monitor.
// Borrow the closest monitor timing without changing the visible dashes.
export function computerTime(map, width, x, y) {
  const offset = (y * width + x) * 4
  const time = map[offset]
  if (time < 208 || x < 173 || x > 381 || y < 60 || y > 122) return time
  for (let step = 1; step <= 16; step++) {
    const above = map[offset - step * width * 4]
    const below = map[offset + step * width * 4]
    if (above < 110) return above
    if (below < 110) return below
  }
  return time
}

function server(x, y) {
  if (x >= 140 && x < 288 && y < 116) {
    const row = Math.floor(y / 39)
    return .19 * row + .15 * turn(x - 215, y - (row * 39 + 19))
  }
  return .56 + .4 * turn(x - 200, y - 128)
}

function delivery(x, y) {
  if (x > 400 && y < 230) return .05 + .1 * (x - 400) / 75
  if (y > 395 || (y > 370 && x < 472) || x < 380) return .74 + .25 * (1 - x / 620)
  if (y < 296 || (y < 312 && x <= 530 && x >= 405)) return .15 + .25 * turn(x - 470, y - 273)
  return .41 + .33 * turn(x - 470, y - 349)
}

const passes = { 'etched-server': server, gearup: delivery }

// Separate the wheel at its silhouette so the tag and ground stay on the page.
function wheelMask(width, height) {
  const mask = document.createElement('canvas')
  mask.width = width
  mask.height = height
  const ctx = mask.getContext('2d')
  ctx.fill(new Path2D('M30 230 C33 134 86 32 198 23 Q280 10 318 36 C420 93 420 311 309 403 Q295 424 236 429 C98 445 23 361 30 230Z'))
  return ctx.getImageData(0, 0, width, height).data
}

function wheelTime(x, y) {
  const u = (x - 269 + .11 * (y - 225)) / 124
  const v = (y - 225) / 202
  const distance = Math.hypot(u, v)
  if (distance > 1.03) return .05 + .26 * y / 427
  return .28 + .58 * turn(u, v) + .13 * (1 - distance)
}

// All ink, including the original computer timing map, uses the same
// smooth alpha ramp. Store only inked pixels and their arrival times.
export function preparePrint(context, image, timing, name, duration) {
  const { width, height } = context.canvas
  const size = width * height
  let map
  if (timing) {
    context.drawImage(timing, 0, 0, width, height)
    map = context.getImageData(0, 0, width, height).data
    context.clearRect(0, 0, width, height)
  }
  const wheel = name === 'gearup' && wheelMask(width, height)
  context.drawImage(image, 0, 0, width, height)
  const pixels = context.getImageData(0, 0, width, height)
  const marks = new Uint32Array(size)
  const alpha = new Uint8Array(size)
  const start = new Uint16Array(size)
  const fade = 185
  const data = pixels.data
  let count = 0
  for (let i = 3; i < data.length; i += 4) {
    if (!data[i]) continue
    const index = i >> 2
    const x = index % width
    const y = Math.floor(index / width)
    const time = map ? computerTime(map, width, x, y) / 255 : wheel[i] ? wheelTime(x, y) : passes[name](x, y)
    // Slight irregularity separates the fine hatching from the darker contour.
    const hatch = map ? 0 : ((x + y * 3) % 13) * 3 + (255 - data[i]) * .24
    const offset = wheel ? (wheel[i] ? 0 : 1930) : 0
    const length = wheel ? (wheel[i] ? 1000 : duration - offset) : duration
    start[count] = offset + Math.min(length - fade, Math.max(0, time * (length - fade) + hatch))
    marks[count] = i
    alpha[count++] = data[i]
    data[i] = 0
  }
  context.clearRect(0, 0, width, height)
  return (elapsed) => {
    for (let i = 0; i < count; i++) {
      const t = Math.min(1, Math.max(0, (elapsed - start[i]) / fade))
      data[marks[i]] = alpha[i] * t * t * (3 - 2 * t)
    }
    context.putImageData(pixels, 0, 0)
  }
}

// Rotate the spokes in the wheel's inclined plane. Its projected rim is
// elliptical, so a flat rotation of the whole print would make it wobble.
export function rollWheel(context, layer, elapsed) {
  const t = Math.max(0, Math.min(1, (elapsed - 800) / 1240))
  const distance = 209 * (1 - t) ** 2 * (1 + 2 * t)
  context.clearRect(0, 0, layer.width, layer.height)
  context.save()
  context.translate(distance, 0)
  context.drawImage(layer, 0, 0)
  if (distance > .1) {
    context.translate(269, 225)
    context.transform(99, 0, -18, 154, 0, 0)
    context.beginPath()
    context.arc(0, 0, 1, 0, 2 * Math.PI)
    context.clip()
    context.clearRect(-1, -1, 2, 2)
    context.rotate(distance / 125)
    context.transform(1 / 99, 0, 18 / (99 * 154), 1 / 154, 0, 0)
    context.drawImage(layer, -269, -225)
  }
  context.restore()
}
