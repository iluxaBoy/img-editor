import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { Adjustments, CropRegion, FilterType, ImageDocument } from '@/types/editor'
import { DEFAULT_ADJUSTMENTS } from '@/types/editor'
import { clearImageCache } from '@/utils/imagePipeline'

export type EditorMode = 'adjust' | 'crop'

export const useImageEditorStore = defineStore('imageEditor', () => {
  const sourceFileName = ref<string | null>(null)
  const originalUrl = ref<string | null>(null)
  const crop = ref<CropRegion | null>(null)
  const adjustments = ref<Adjustments>({ ...DEFAULT_ADJUSTMENTS })
  const filter = ref<FilterType>('none')
  const mode = ref<EditorMode>('adjust')
  const showOriginal = ref(false)

  const hasImage = computed(() => originalUrl.value !== null)

  const document = computed<ImageDocument | null>(() => {
    if (!originalUrl.value || !sourceFileName.value) {
      return null
    }

    return {
      sourceFileName: sourceFileName.value,
      originalUrl: originalUrl.value,
      crop: crop.value,
      adjustments: adjustments.value,
      filter: filter.value,
    }
  })

  function loadFile(file: File) {
    resetEdits()

    if (originalUrl.value) {
      clearImageCache(originalUrl.value)
      URL.revokeObjectURL(originalUrl.value)
    }

    sourceFileName.value = file.name
    originalUrl.value = URL.createObjectURL(file)
    mode.value = 'adjust'
    showOriginal.value = false
  }

  function setCrop(region: CropRegion | null) {
    crop.value = region
    mode.value = 'adjust'
  }

  function clearCrop() {
    crop.value = null
  }

  function setAdjustments(next: Partial<Adjustments>) {
    adjustments.value = { ...adjustments.value, ...next }
  }

  function setFilter(next: FilterType) {
    filter.value = next
  }

  function setMode(next: EditorMode) {
    mode.value = next
  }

  function setShowOriginal(value: boolean) {
    showOriginal.value = value
  }

  function resetEdits() {
    crop.value = null
    adjustments.value = { ...DEFAULT_ADJUSTMENTS }
    filter.value = 'none'
    showOriginal.value = false
  }

  function clearImage() {
    if (originalUrl.value) {
      clearImageCache(originalUrl.value)
      URL.revokeObjectURL(originalUrl.value)
    }

    sourceFileName.value = null
    originalUrl.value = null
    resetEdits()
    mode.value = 'adjust'
  }

  return {
    sourceFileName,
    originalUrl,
    crop,
    adjustments,
    filter,
    mode,
    showOriginal,
    hasImage,
    document,
    loadFile,
    setCrop,
    clearCrop,
    setAdjustments,
    setFilter,
    setMode,
    setShowOriginal,
    resetEdits,
    clearImage,
  }
})
