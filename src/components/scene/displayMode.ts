import { createContext, useContext } from 'react'

export type DisplayMode = 'flat' | 'wireframe' | 'textured'

export const DisplayModeContext = createContext<DisplayMode>('textured')

export function useDisplayMode(): DisplayMode {
  return useContext(DisplayModeContext)
}
