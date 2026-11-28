/**
 * Globe colours for each theme. Dark = the original amber "control room" look (unchanged).
 * Light = the same amber brand on a pale sphere, so the globe reads on the light background.
 * scene.js (WebGL), StaticGlobe.jsx (first paint) and the clock bezel all read from here.
 */
import { useEffect, useState } from 'react'

export const PALETTES = {
  dark: {
    name: 'dark',
    body: '#0a0f2e', // sphere base
    rim: '#ffb224', // fresnel rim (WebGL)
    halo: '#f5a524', // atmosphere
    grat: '#ffb224', // graticule
    landDim: '#9aa1e6',
    landLit: '#d9dcff',
    marker: '#eaedff', // home marker and bezel hand
    city: '#c9c6ff',
    stops: ['#151c4a', '#0a0f2e', '#070b22'], // static sphere gradient
    bands: ['#8a6a2e', '#c79a45', '#ffd88a'], // static land-dot bands
    rimStroke: '#ffd27a',
    hour: '#9aa3cc', // bezel hour numbers
    clock: '#ffd27a', // 09:42
    ring: '#2b3570',
    ringDot: '#1d2553',
    tickHour: '#4a5394',
    tickMinor: '#262f63',
    sweep: '#ffb224',
    tones: { sent: '#ffb224', reply: '#2dd4bf', booked: '#34d399' },
  },
  light: {
    name: 'light',
    body: '#fffdf8',
    rim: '#f5a524',
    halo: '#f5b041',
    grat: '#b7791f',
    landDim: '#d9a441',
    landLit: '#9a5f06',
    marker: '#1c1708',
    city: '#7a4e0e',
    stops: ['#fffdf8', '#fbf1de', '#f3e2bd'],
    bands: ['#d9b57a', '#c9913f', '#9a5f06'],
    rimStroke: '#e8900c',
    hour: '#6b6253',
    clock: '#9a5f06',
    ring: '#dcc9a3',
    ringDot: '#e6d6b6',
    tickHour: '#b9a27a',
    tickMinor: '#d7c6a6',
    sweep: '#e8900c',
    tones: { sent: '#e8900c', reply: '#a8763a', booked: '#b45309' },
  },
}

/** Current palette, following <html data-theme> (light until the theme is read on mount). */
export function useGlobePalette() {
  const [name, setName] = useState('light')
  useEffect(() => {
    const read = () => setName(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
    read()
    const observer = new MutationObserver(read)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => observer.disconnect()
  }, [])
  return PALETTES[name]
}
