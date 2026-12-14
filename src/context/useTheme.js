import { useContext } from 'react'
import { ThemeContext } from './theme-context'

/** Read the active theme and its toggle from the nearest ThemeProvider. */
export function useTheme() {
  return useContext(ThemeContext)
}
