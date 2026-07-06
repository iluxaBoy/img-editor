<script lang="ts" setup>
  import { ref } from 'vue'
  import { useImageEditorStore } from '@/stores/imageEditor'
  import { downloadCanvas, renderDocument } from '@/utils/imagePipeline'

  const store = useImageEditorStore()
  const exporting = ref(false)

  async function exportImage() {
    if (!store.document) return

    exporting.value = true

    try {
      const canvas = await renderDocument(store.document)
      const baseName = store.sourceFileName?.replace(/\.[^.]+$/, '') ?? 'edited-image'

      downloadCanvas(canvas, `${baseName}-edited.png`)
    } finally {
      exporting.value = false
    }
  }

  function toggleCropMode() {
    store.setMode(store.mode === 'crop' ? 'adjust' : 'crop')
  }
</script>

<template>
  <div class="d-flex flex-column ga-3">
    <div class="text-overline text-primary font-weight-bold">Tools</div>

    <v-btn
      block
      prepend-icon="mdi-crop"
      :color="store.mode === 'crop' ? 'primary' : 'secondary'"
      :variant="store.mode === 'crop' ? 'flat' : 'tonal'"
      :disabled="!store.hasImage"
      @click="toggleCropMode"
    >
      {{ store.mode === 'crop' ? 'Finish Cropping' : 'Crop Image' }}
    </v-btn>

    <v-btn
      block
      color="primary"
      variant="flat"
      prepend-icon="mdi-download"
      :loading="exporting"
      :disabled="!store.hasImage"
      @click="exportImage"
    >
      Export Image
    </v-btn>
    <div class="text-center">
      <span class="text-disabled text-caption">Download as PNG</span>
    </div>
  </div>
</template>
