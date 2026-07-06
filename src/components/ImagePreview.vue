<script lang="ts" setup>
  import { onBeforeUnmount, ref, watch } from 'vue'
  import FileUploader from '@/components/FileUploader.vue'
  import { useImageEditorStore } from '@/stores/imageEditor'
  import { renderDocument } from '@/utils/imagePipeline'

  const store = useImageEditorStore()

  const canvasRef = ref<HTMLCanvasElement | null>(null)
  let renderToken = 0
  let debounceTimeout: number | null = null

  async function renderPreview() {
    if (!store.document || store.showOriginal) {
      return
    }

    const token = ++renderToken
    const canvas = await renderDocument(store.document, { maxPreviewWidth: 1200 })

    if (token !== renderToken || !canvasRef.value) {
      return
    }

    const context = canvasRef.value.getContext('2d')
    if (!context) {
      return
    }

    canvasRef.value.width = canvas.width
    canvasRef.value.height = canvas.height
    context.clearRect(0, 0, canvas.width, canvas.height)
    context.drawImage(canvas, 0, 0)
  }

  watch(
    () => [store.document, store.showOriginal, store.adjustments, store.filter, store.crop],
    () => {
      if (debounceTimeout) {
        window.clearTimeout(debounceTimeout)
      }
      debounceTimeout = window.setTimeout(() => {
        void renderPreview()
      }, 10)
    },
    { deep: true, immediate: true },
  )

  onBeforeUnmount(() => {
    renderToken += 1
    if (debounceTimeout) {
      window.clearTimeout(debounceTimeout)
    }
  })
</script>

<template>
  <div class="preview-container">
    <div
      v-if="store.hasImage"
      class="preview-content"
    >
      <div class="preview-wrapper">
        <div class="checkerboard-bg"></div>
        <img
          v-if="store.showOriginal && store.originalUrl"
          :src="store.originalUrl"
          alt="Original image"
          class="preview-media"
        />

        <canvas
          v-else
          ref="canvasRef"
          class="preview-media"
        />
      </div>

      <v-fade-transition>
        <div
          v-if="store.showOriginal"
          class="preview-overlay"
        >
          <v-chip
            color="white"
            variant="flat"
            density="comfortable"
            prepend-icon="mdi-eye"
            class="font-weight-bold"
          >
            ORIGINAL
          </v-chip>
        </div>
      </v-fade-transition>
    </div>

    <div
      v-else
      class="preview-empty"
    >
      <FileUploader variant="card" />
    </div>
  </div>
</template>

<style scoped>
  .preview-container {
    width: 100%;
    height: 100%;
    min-height: 400px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  .preview-content {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  .preview-wrapper {
    position: relative;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    border-radius: 4px;
    overflow: hidden;
    display: flex;
    line-height: 0;
  }

  .checkerboard-bg {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: -1;
    background-color: rgb(var(--v-theme-surface));
    background-image:
      linear-gradient(45deg, rgba(var(--v-theme-on-surface), 0.05) 25%, transparent 25%),
      linear-gradient(-45deg, rgba(var(--v-theme-on-surface), 0.05) 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, rgba(var(--v-theme-on-surface), 0.05) 75%),
      linear-gradient(-45deg, transparent 75%, rgba(var(--v-theme-on-surface), 0.05) 75%);
    background-size: 20px 20px;
    background-position:
      0 0,
      0 10px,
      10px -10px,
      -10px 0px;
  }

  .preview-media {
    max-width: 100%;
    max-height: 80vh;
    object-fit: contain;
    transition: opacity 0.2s ease;
  }

  .preview-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 16px;
    pointer-events: none;
  }

  .preview-empty {
    text-align: center;
    padding: 3rem;
  }
</style>
