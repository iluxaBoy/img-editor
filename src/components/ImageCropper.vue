<script lang="ts" setup>
  import { computed, onBeforeUnmount, ref, watch, nextTick } from 'vue'
  import Cropper from 'cropperjs'
  import { useImageEditorStore } from '@/stores/imageEditor'
  import { cropRegionFromSelection } from '@/utils/imagePipeline'

  const store = useImageEditorStore()

  const containerRef = ref<HTMLElement | null>(null)
  const imageRef = ref<HTMLImageElement | null>(null)
  const isInitializing = ref(false)
  let cropper: Cropper | null = null

  const imageUrl = computed(() => store.originalUrl ?? '')

  function destroyCropper() {
    if (cropper) {
      cropper.destroy()
      cropper = null
    }
  }

  async function initCropper() {
    destroyCropper()

    if (!imageRef.value || !containerRef.value || !store.originalUrl) {
      return
    }

    isInitializing.value = true

    try {
      if (!imageRef.value.complete) {
        await new Promise((resolve) => {
          if (imageRef.value) imageRef.value.onload = resolve
        })
      }

      cropper = new Cropper(imageRef.value, {
        container: containerRef.value,
        template: `
          <cropper-canvas background>
            <cropper-image></cropper-image>
            <cropper-shade></cropper-shade>
            <cropper-handle action="select" plain></cropper-handle>
            <cropper-selection initial-coverage="1" movable resizable>
              <cropper-grid role="grid" bordered covered></cropper-grid>
              <cropper-crosshair centered></cropper-crosshair>
              <cropper-handle action="move" theme-color="rgba(255, 255, 255, 0.35)"></cropper-handle>
              <cropper-handle action="n-resize"></cropper-handle>
              <cropper-handle action="e-resize"></cropper-handle>
              <cropper-handle action="s-resize"></cropper-handle>
              <cropper-handle action="w-resize"></cropper-handle>
              <cropper-handle action="ne-resize"></cropper-handle>
              <cropper-handle action="nw-resize"></cropper-handle>
              <cropper-handle action="se-resize"></cropper-handle>
              <cropper-handle action="sw-resize"></cropper-handle>
            </cropper-selection>
          </cropper-canvas>
        `,
      })
    } finally {
      isInitializing.value = false
    }
  }

  async function applyCrop() {
    if (!cropper) return

    const selection = cropper.getCropperSelection()
    const cropperImage = cropper.getCropperImage()
    const cropperCanvas = cropper.getCropperCanvas()

    if (!selection || !cropperImage || !cropperCanvas) {
      return
    }

    const image = await cropperImage.$ready()
    const region = cropRegionFromSelection(
      {
        x: selection.x,
        y: selection.y,
        width: selection.width,
        height: selection.height,
      },
      cropperImage,
      cropperCanvas,
      image.naturalWidth,
      image.naturalHeight,
    )

    store.setCrop(region)
    store.setMode('adjust')
  }

  function cancelCrop() {
    store.setMode('adjust')
  }

  watch(
    () => [store.mode, store.originalUrl] as const,
    async ([mode, url]) => {
      if (mode === 'crop' && url) {
        await nextTick()
        initCropper()
      } else {
        destroyCropper()
      }
    },
    { immediate: true },
  )

  onBeforeUnmount(destroyCropper)
</script>

<template>
  <div class="cropper-panel">
    <div class="cropper-viewport">
      <div class="checkerboard-bg"></div>
      <div
        ref="containerRef"
        class="cropper-container"
      >
        <img
          v-if="imageUrl"
          ref="imageRef"
          :src="imageUrl"
          alt="Crop target"
          class="cropper-source"
        />
      </div>

      <v-overlay
        v-model="isInitializing"
        contained
        class="align-center justify-center"
      >
        <v-progress-circular
          indeterminate
          color="primary"
        />
      </v-overlay>
    </div>

    <div class="d-flex align-center justify-center ga-3 mt-6">
      <v-btn
        color="primary"
        variant="flat"
        prepend-icon="mdi-check"
        size="large"
        class="text-none"
        @click="applyCrop"
      >
        Apply Crop
      </v-btn>

      <v-btn
        color="secondary"
        prepend-icon="mdi-close"
        size="large"
        class="text-none"
        @click="cancelCrop"
      >
        Cancel
      </v-btn>

      <v-divider
        vertical
        inset
        class="mx-2"
        v-if="store.crop"
      />

      <v-btn
        v-if="store.crop"
        variant="text"
        color="error"
        prepend-icon="mdi-crop-free"
        class="text-none"
        @click="store.clearCrop()"
      >
        Reset Crop
      </v-btn>
    </div>
  </div>
</template>

<style scoped>
  .cropper-panel {
    width: 100%;
    display: flex;
    flex-direction: column;
  }

  .cropper-viewport {
    position: relative;
    width: 100%;
    height: 70vh;
    min-height: 400px;
    max-height: 600px;
    background: #000;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  }

  .cropper-container {
    width: 100%;
    height: 100%;
    display: block;
  }

  .cropper-source {
    display: none;
  }

  .checkerboard-bg {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 0;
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
    opacity: 0.1;
  }

  :deep(cropper-canvas) {
    display: block;
    width: 100%;
    height: 100%;
  }
</style>
