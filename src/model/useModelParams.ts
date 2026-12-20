import { useCallback, useState } from 'react'
import { DEFAULT_PARAMS } from './parameters'
import type { FaceColors, ModelParams } from './types'

export interface ModelParamsController {
  /** Values currently shown in the controls (edited but not applied yet). */
  draft: ModelParams
  /** Values the scene renders; updated only by `generate`. */
  applied: ModelParams
  setParam: <K extends keyof ModelParams>(
    key: K,
    value: ModelParams[K],
  ) => void
  setFaceColor: (key: keyof FaceColors, color: string) => void
  generate: () => void
}

export function useModelParams(
  initial: ModelParams = DEFAULT_PARAMS,
): ModelParamsController {
  const [draft, setDraft] = useState<ModelParams>(initial)
  const [applied, setApplied] = useState<ModelParams>(initial)

  const setParam = useCallback(
    <K extends keyof ModelParams>(key: K, value: ModelParams[K]) => {
      setDraft((current) => ({ ...current, [key]: value }))
    },
    [],
  )

  const setFaceColor = useCallback(
    (key: keyof FaceColors, color: string) => {
      setDraft((current) => ({
        ...current,
        faceColors: { ...current.faceColors, [key]: color },
      }))
    },
    [],
  )

  const generate = useCallback(() => {
    setApplied(draft)
  }, [draft])

  return { draft, applied, setParam, setFaceColor, generate }
}
