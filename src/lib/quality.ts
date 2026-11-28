import { createContext, useContext } from 'react'

export type Quality = { high: boolean; reduced: boolean; mobile: boolean }

export const QualityContext = createContext<Quality>({ high: true, reduced: false, mobile: false })

export function useQuality(): Quality {
  return useContext(QualityContext)
}
