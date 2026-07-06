export interface CropRegion {
  x: number
  y: number
  width: number
  height: number
}

export interface Adjustments {
  brightness: number
  contrast: number
  saturation: number
}

export type FilterType = 'none' | 'grayscale' | 'sepia'

export interface ImageDocument {
  sourceFileName: string
  originalUrl: string
  crop: CropRegion | null
  adjustments: Adjustments
  filter: FilterType
}

export const DEFAULT_ADJUSTMENTS: Adjustments = {
  brightness: 100,
  contrast: 100,
  saturation: 100,
}
