/**
 * Light / dark theme. The choice is stored in localStorage ('theme'); when the
 * visitor has not chosen, the system preference is used. The resolved theme is
 * always written to <html data-theme>, which the CSS tokens and useThemeColors read.
 */
const KEY = 'theme'

export function systemTheme() {
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export function savedTheme() {
  try {
    const value = localStorage.getItem(KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

export function currentTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
}

export function setTheme(theme) {
  applyTheme(theme)
  try {
    localStorage.setItem(KEY, theme)
  } catch {
    // Storage blocked: the switch still works for this page view.
  }
}
