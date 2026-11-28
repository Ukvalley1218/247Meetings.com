/**
 * Pure geo helpers shared by the three.js globe and the static SVG fallback.
 * No DOM, no three: safe to import during SSR.
 */

/**
 * A coarse land mask on a 5° grid. Row r covers latitudes 90-5r .. 85-5r (north to south),
 * column c covers longitudes -180+5c .. -175+5c. Each row lists inclusive [from, to] column spans.
 * Stylised on purpose: the globe is a dot matrix, not a map.
 */
const LAND = [
  [],
  [[18, 23], [24, 30]],
  [[12, 22], [22, 32], [39, 41], [55, 57]],
  [[4, 8], [11, 21], [25, 31], [46, 47], [50, 64]],
  [[3, 8], [8, 24], [25, 31], [31, 33], [38, 42], [42, 71]],
  [[3, 8], [8, 16], [20, 23], [26, 27], [37, 42], [42, 71]],
  [[4, 10], [10, 16], [20, 24], [34, 35], [37, 41], [41, 63], [67, 68]],
  [[10, 24], [34, 36], [36, 44], [44, 63], [64, 64]],
  [[11, 25], [35, 44], [44, 62], [64, 64]],
  [[11, 22], [34, 36], [38, 41], [41, 44], [45, 61], [64, 64]],
  [[11, 20], [34, 35], [38, 40], [41, 44], [45, 60], [62, 64]],
  [[12, 19], [34, 42], [42, 46], [46, 60], [62, 62]],
  [[13, 16], [19, 19], [33, 42], [43, 46], [47, 49], [50, 59], [60, 60]],
  [[14, 16], [19, 20], [32, 43], [44, 47], [49, 53], [54, 58]],
  [[15, 18], [32, 43], [44, 46], [50, 52], [55, 57], [60, 60]],
  [[18, 19], [21, 23], [32, 44], [44, 46], [51, 51], [55, 57], [60, 60]],
  [[20, 23], [33, 45], [52, 52], [56, 56], [61, 61]],
  [[20, 25], [37, 44], [55, 57], [58, 59], [60, 60]],
  [[20, 27], [38, 43], [56, 56], [58, 59], [62, 65]],
  [[20, 28], [38, 43], [57, 58], [64, 65]],
  [[20, 28], [38, 43], [45, 45], [62, 64]],
  [[21, 28], [38, 43], [45, 45], [60, 65]],
  [[22, 27], [38, 42], [45, 45], [58, 66]],
  [[21, 26], [39, 42], [58, 66]],
  [[21, 25], [39, 41], [59, 63], [64, 66]],
  [[21, 24], [64, 65], [71, 71]],
  [[21, 23], [65, 65], [70, 70]],
  [[21, 22]],
  [[21, 21]],
  [],
  [],
  [[4, 20], [30, 71]],
  [[0, 71]],
  [[0, 71]],
  [[0, 71]],
  [[0, 71]],
]

export function isLand(lat, lon) {
  const r = Math.min(35, Math.max(0, Math.floor((90 - lat) / 5)))
  const c = Math.min(71, Math.max(0, Math.floor((lon + 180) / 5)))
  return LAND[r].some(([a, b]) => c >= a && c <= b)
}

/** Evenly spread points on a sphere (Fibonacci lattice), returned as [lat, lon] in degrees. */
export function fibonacciLatLon(count) {
  const out = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const theta = golden * i
    const lat = (Math.asin(y) * 180) / Math.PI
    let lon = ((theta * 180) / Math.PI) % 360
    if (lon > 180) lon -= 360
    out.push([lat, lon])
  }
  return out
}

/** Land dots for the globe; Antarctica is thinned so the south pole does not read as a cap. */
export function landDots(count) {
  return fibonacciLatLon(count).filter(([lat, lon], i) => isLand(lat, lon) && (lat > -62 || i % 3 === 0))
}

/** Unit vector for a lat/lon; lon 0 faces +z (towards the camera before rotation). */
export function latLonToXYZ(lat, lon, r = 1) {
  const la = (lat * Math.PI) / 180
  const lo = (lon * Math.PI) / 180
  return [r * Math.cos(la) * Math.sin(lo), r * Math.sin(la), r * Math.cos(la) * Math.cos(lo)]
}

/** The home mailbox and the leads Nova writes to, ordered east to west (the order 09:42 arrives). */
export const HOME = { name: 'London', lat: 51.5, lon: -0.1 }

export const CITIES = [
  { name: 'Sydney', lat: -33.9, lon: 151.2 },
  { name: 'Tokyo', lat: 35.7, lon: 139.7 },
  { name: 'Singapore', lat: 1.35, lon: 103.8 },
  { name: 'Mumbai', lat: 19.1, lon: 72.9 },
  { name: 'Dubai', lat: 25.2, lon: 55.3 },
  { name: 'Nairobi', lat: -1.3, lon: 36.8 },
  { name: 'Berlin', lat: 52.5, lon: 13.4 },
  { name: 'Lagos', lat: 6.5, lon: 3.4 },
  { name: 'Madrid', lat: 40.4, lon: -3.7 },
  { name: 'São Paulo', lat: -23.5, lon: -46.6 },
  { name: 'New York', lat: 40.7, lon: -74.0 },
  { name: 'Toronto', lat: 43.7, lon: -79.4 },
  { name: 'Austin', lat: 30.3, lon: -97.7 },
  { name: 'Mexico City', lat: 19.4, lon: -99.1 },
  { name: 'San Francisco', lat: 37.8, lon: -122.4 },
]

/** Example meeting slots shown on the green "Meeting booked" ping. */
export const SLOTS = ['Tue 10:00', 'Wed 14:30', 'Thu 11:00', 'Fri 09:30']

/** Starting view, shared by the SVG fallback and the live globe so the swap is seamless. */
export const VIEW = {
  /** Longitude facing the viewer. */
  frontLon: -22,
  /** Degrees the north pole leans towards the viewer. */
  tilt: 18,
  /** Globe radius as a fraction of the (square) stage width. */
  radius: 0.36,
}

/** Rotate a unit vector by the spin (around y, radians) and then the tilt (around x, radians). */
export function rotate([x, y, z], spin, tilt) {
  const x1 = x * Math.cos(spin) + z * Math.sin(spin)
  const z1 = -x * Math.sin(spin) + z * Math.cos(spin)
  return [x1, y * Math.cos(tilt) - z1 * Math.sin(tilt), y * Math.sin(tilt) + z1 * Math.cos(tilt)]
}

const DEG = Math.PI / 180

/** Orthographic projection for the starting view: x right, y up, z towards the viewer. */
export function toView(p) {
  return rotate(p, -VIEW.frontLon * DEG, VIEW.tilt * DEG)
}

export function project(lat, lon, r = 1) {
  return toView(latLonToXYZ(lat, lon, r))
}

/**
 * Points along a lifted great-circle arc between two places (unit-sphere coords).
 * Longer hops fly higher, like a flight path.
 */
export function arcPoints(from, to, segments = 64) {
  const a = latLonToXYZ(from.lat, from.lon)
  const b = latLonToXYZ(to.lat, to.lon)
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))
  const omega = Math.acos(dot)
  const lift = 0.08 + 0.32 * (omega / Math.PI)
  const pts = []
  for (let i = 0; i <= segments; i++) {
    const t = i / segments
    const s = Math.sin(omega) || 1
    const ka = Math.sin((1 - t) * omega) / s
    const kb = Math.sin(t * omega) / s
    const h = 1 + lift * Math.sin(Math.PI * t)
    pts.push([(a[0] * ka + b[0] * kb) * h, (a[1] * ka + b[1] * kb) * h, (a[2] * ka + b[2] * kb) * h])
  }
  return pts
}
