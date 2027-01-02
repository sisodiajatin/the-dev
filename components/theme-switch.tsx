'use client'

import { useSyncExternalStore } from 'react'

const isDark = () => {
  const { theme } = document.documentElement.dataset
  return theme ? theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
}

function subscribe(onChange: () => void) {
  const watcher = new MutationObserver(onChange)
  const system = matchMedia('(prefers-color-scheme: dark)')
  watcher.observe(document.documentElement, { attributeFilter: ['data-theme'] })
  system.addEventListener('change', onChange)
  return () => {
    watcher.disconnect()
    system.removeEventListener('change', onChange)
  }
}

export function ThemeSwitch() {
  const dark = useSyncExternalStore(subscribe, isDark, () => false)
  const toggle = () => {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch {}
  }
  return (
    <button className="theme" type="button" role="switch" aria-label="Dark mode" aria-checked={dark} onClick={toggle}>
      <span className="track"><span className="knob" /></span>
    </button>
  )
}
