import { createContext, useContext } from 'react'

export const MirrorXContext = createContext(false)
export const MirrorYContext = createContext(false)
export const MirrorZContext = createContext(false)

export function useMirrorX(): boolean {
  return useContext(MirrorXContext)
}

export function useMirrorY(): boolean {
  return useContext(MirrorYContext)
}

export function useMirrorZ(): boolean {
  return useContext(MirrorZContext)
}
