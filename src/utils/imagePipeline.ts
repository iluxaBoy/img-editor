import type { Adjustments, CropRegion, FilterType, ImageDocument } from '@/types/editor'

const imageCache = new Map<string, HTMLImageElement>()

async function loadImage(url: string): Promise<HTMLImageElement> {
  const cached = imageCache.get(url)
  if (cached) return cached

  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => {
      imageCache.set(url, image)
      resolve(image)
    }
    image.onerror = () => reject(new Error('Failed to load image'))
    image.src = url
  })
}

export function clearImageCache(url?: string) {
  if (url) {
    imageCache.delete(url)
  } else {
    imageCache.clear()
  }
}

function clampCrop(region: CropRegion, naturalWidth: number, naturalHeight: number): CropRegion {
  const x = Math.max(0, Math.min(region.x, naturalWidth - 1))
  const y = Math.max(0, Math.min(region.y, naturalHeight - 1))
  const width = Math.max(1, Math.min(region.width, naturalWidth - x))
  const height = Math.max(1, Math.min(region.height, naturalHeight - y))

  return { x, y, width, height }
}

export function buildCssFilter(adjustments: Adjustments, filter: FilterType): string {
  const parts = [
    `brightness(${adjustments.brightness}%)`,
    `contrast(${adjustments.contrast}%)`,
    `saturate(${adjustments.saturation}%)`,
  ]

  if (filter === 'grayscale') {
    parts.push('grayscale(100%)')
  } else if (filter === 'sepia') {
    parts.push('sepia(80%)')
  }

  return parts.join(' ')
}

export function cropRegionFromSelection(
  selection: { x: number; y: number; width: number; height: number },
  imageElement: HTMLElement,
  canvasElement: HTMLElement,
  naturalWidth: number,
  naturalHeight: number,
): CropRegion {
  const canvasRect = canvasElement.getBoundingClientRect()
  const imageRect = imageElement.getBoundingClientRect()

  const imageX = imageRect.left - canvasRect.left
  const imageY = imageRect.top - canvasRect.top
  const imageWidth = imageRect.width
  const imageHeight = imageRect.height

  const relativeX = (selection.x - imageX) / imageWidth
  const relativeY = (selection.y - imageY) / imageHeight
  const relativeWidth = selection.width / imageWidth
  const relativeHeight = selection.height / imageHeight

  return clampCrop(
    {
      x: Math.round(relativeX * naturalWidth),
      y: Math.round(relativeY * naturalHeight),
      width: Math.round(relativeWidth * naturalWidth),
      height: Math.round(relativeHeight * naturalHeight),
    },
    naturalWidth,
    naturalHeight,
  )
}

export async function renderDocument(
  document: ImageDocument,
  options?: { maxPreviewWidth?: number },
): Promise<HTMLCanvasElement> {
  const image = await loadImage(document.originalUrl)
  const sourceCrop = document.crop
    ? clampCrop(document.crop, image.naturalWidth, image.naturalHeight)
    : {
        x: 0,
        y: 0,
        width: image.naturalWidth,
        height: image.naturalHeight,
      }

  let outputWidth = sourceCrop.width
  let outputHeight = sourceCrop.height

  if (options?.maxPreviewWidth && outputWidth > options.maxPreviewWidth) {
    const scale = options.maxPreviewWidth / outputWidth
    outputWidth = Math.round(outputWidth * scale)
    outputHeight = Math.round(outputHeight * scale)
  }

  const canvas = window.document.createElement('canvas')
  canvas.width = outputWidth
  canvas.height = outputHeight

  const context = canvas.getContext('2d')
  if (!context) {
    throw new Error('Canvas is not supported')
  }

  context.filter = buildCssFilter(document.adjustments, document.filter)
  context.drawImage(
    image,
    sourceCrop.x,
    sourceCrop.y,
    sourceCrop.width,
    sourceCrop.height,
    0,
    0,
    outputWidth,
    outputHeight,
  )

  return canvas
}

export function downloadCanvas(canvas: HTMLCanvasElement, fileName: string): void {
  canvas.toBlob((blob) => {
    if (!blob) {
      return
    }

    const url = URL.createObjectURL(blob)
    const link = window.document.createElement('a')
    link.href = url
    link.download = fileName
    link.click()
    URL.revokeObjectURL(url)
  }, 'image/png')
}
