import { Moon, Sun } from 'lucide-react'
import { useState } from 'react'
import { applyTheme, currentTheme } from '../lib/theme'

export function ThemeToggle() {
  const [theme, setTheme] = useState(currentTheme)
  const next = theme === 'dark' ? 'light' : 'dark'

  return (
    <button
      type="button"
      onClick={() => {
        applyTheme(next)
        setTheme(next)
      }}
      aria-label={next === 'dark' ? 'ダークモードに切り替える' : 'ライトモードに切り替える'}
      className="group inline-flex size-11 items-center justify-center rounded-8 border border-line bg-surface text-fg transition-colors duration-150 ease-hover hover:bg-surface-raised focus-visible:transition-none active:bg-surface-raised active:duration-100 active:ease-press"
    >
      <span className="inline-flex motion-safe:transition-transform motion-safe:duration-100 motion-safe:ease-press motion-safe:group-active:scale-95">
        {theme === 'dark' ? <Sun aria-hidden className="size-5" /> : <Moon aria-hidden className="size-5" />}
      </span>
    </button>
  )
}
