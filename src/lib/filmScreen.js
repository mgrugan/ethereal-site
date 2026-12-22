// Draws the film. With WebGL it can also make the pictures in between two
// frames: motion.webp holds a small map per pair of frames saying which way
// each part of the picture moves, and both frames are slid along it to meet.
// Without WebGL it draws whole frames.

const VERT = `
attribute vec2 p;
varying vec2 uv;
uniform vec2 crop;
void main() {
  uv = p * vec2(0.5, -0.5) * crop + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}`

// tile: left, top, width and height of this pair's map in motion.webp. The
// left half of a map is movement across, the right half is movement down.
const FRAG = `
precision highp float;
varying vec2 uv;
uniform sampler2D a, b, motion;
uniform float t, scale;
uniform vec4 tile;
uniform vec2 texel;
float along(float side) {
  vec2 s = vec2((uv.x + side) * 0.5, uv.y);
  vec2 edge = texel * 0.5;
  vec2 lo = tile.xy + vec2(side * 0.5 * tile.z, 0.0) + edge;
  vec2 hi = tile.xy + vec2((side + 1.0) * 0.5 * tile.z, tile.w) - edge;
  return (texture2D(motion, clamp(tile.xy + s * tile.zw, lo, hi)).r * 255.0 - 128.0) / 127.0;
}
void main() {
  if (t <= 0.0) { gl_FragColor = texture2D(a, uv); return; }
  vec2 m = vec2(along(0.0), along(1.0)) * scale;
  vec4 from = texture2D(a, uv - m * t);
  vec4 to = texture2D(b, uv + m * (1.0 - t));
  gl_FragColor = mix(from, to, t);
}`

function glScreen(canvas, motion) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' })
  if (!gl) return null
  const program = gl.createProgram()
  for (const [type, code] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
    const s = gl.createShader(type)
    gl.shaderSource(s, code)
    gl.compileShader(s)
    gl.attachShader(program, s)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const p = gl.getAttribLocation(program, 'p')
  gl.enableVertexAttribArray(p)
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0)
  const at = (n) => gl.getUniformLocation(program, n)
  const u = { a: at('a'), b: at('b'), motion: at('motion'), t: at('t'), scale: at('scale'), tile: at('tile'), texel: at('texel'), crop: at('crop') }
  gl.uniform1i(u.a, 0)
  gl.uniform1i(u.b, 1)
  gl.uniform1i(u.motion, 2)

  const texture = () => {
    const x = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, x)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    return x
  }

  // The last few frames used stay on the graphics chip.
  const slots = Array.from({ length: 5 }, () => ({ x: texture(), i: -1, used: 0 }))
  let turn = 0
  let sent = false // whether this turn already handed over a picture
  const load = (unit, i, bitmap) => {
    gl.activeTexture(gl.TEXTURE0 + unit)
    let s = slots.find((x) => x.i === i)
    if (!s) {
      s = slots.reduce((m, x) => (x.used < m.used ? x : m))
      gl.bindTexture(gl.TEXTURE_2D, s.x)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, bitmap)
      s.i = i
      sent = true
    } else gl.bindTexture(gl.TEXTURE_2D, s.x)
    s.used = ++turn
  }

  let ready = false
  let lost = false
  let sheet = { w: 1, h: 1 }
  const onLost = (e) => { e.preventDefault(); lost = true; canvas.style.opacity = 0 }
  canvas.addEventListener('webglcontextlost', onLost)

  return {
    get smooth() { return ready && !lost },
    setMotion(bitmap) {
      gl.activeTexture(gl.TEXTURE2)
      texture()
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, bitmap)
      sheet = { w: bitmap.width, h: bitmap.height }
      ready = true
    },
    draw(i, a, b, t = 0) {
      if (lost) return
      sent = false
      gl.viewport(0, 0, canvas.width, canvas.height)
      const s = Math.max(canvas.width / a.width, canvas.height / a.height)
      gl.uniform2f(u.crop, canvas.width / (a.width * s), canvas.height / (a.height * s))
      load(0, i, a)
      if (b) {
        load(1, i + 1, b)
        const { cols, rows, scale } = motion
        gl.uniform4f(u.tile, (i % cols) / cols, Math.floor(i / cols) / rows, 1 / cols, 1 / rows)
        gl.uniform2f(u.texel, 1 / sheet.w, 1 / sheet.h)
        gl.uniform1f(u.scale, scale[i])
      }
      gl.uniform1f(u.t, b ? t : 0)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    /** Hand a picture over before it's needed, one per turn at most. */
    warm(i, bitmap) {
      if (lost || sent || slots.some((s) => s.i === i)) return
      load(0, i, bitmap)
    },
    forget(i) {
      const s = slots.find((x) => x.i === i)
      if (s) s.i = -1
    },
    close() {
      canvas.removeEventListener('webglcontextlost', onLost)
      slots.forEach((s) => gl.deleteTexture(s.x))
    },
  }
}

function plainScreen(canvas) {
  const ctx = canvas.getContext('2d', { alpha: false })
  return {
    smooth: false,
    setMotion() {},
    warm() {},
    draw(i, b) {
      const s = Math.max(canvas.width / b.width, canvas.height / b.height)
      const w = b.width * s
      const h = b.height * s
      ctx.drawImage(b, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h)
    },
    forget() {},
    close() {},
  }
}

export const makeScreen = (canvas, motion) => glScreen(canvas, motion) ?? plainScreen(canvas)
