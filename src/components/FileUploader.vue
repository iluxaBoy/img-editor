<script lang="ts" setup>
  import { ref } from 'vue'
  import { useImageEditorStore } from '@/stores/imageEditor'

  const props = defineProps<{
    variant?: 'button' | 'card'
  }>()

  const store = useImageEditorStore()
  const fileInput = ref<HTMLInputElement | null>(null)

  function openFilePicker() {
    fileInput.value?.click()
  }

  function onFileChange(event: Event) {
    const input = event.target as HTMLInputElement
    const file = input.files?.[0]

    if (!file || !file.type.startsWith('image/')) {
      return
    }

    store.loadFile(file)
    input.value = ''
  }
</script>

<template>
  <div>
    <input
      ref="fileInput"
      type="file"
      accept="image/*"
      class="d-none"
      @change="onFileChange"
    />

    <v-card
      v-if="props.variant === 'card'"
      variant="flat"
      class="upload-card pa-8 text-center border-dashed"
      color="surface"
      @click="openFilePicker"
    >
      <v-icon
        icon="mdi-cloud-upload-outline"
        size="48"
        color="primary"
        class="mb-4"
      />
      <div class="text-h6 font-weight-bold">Upload Image</div>
      <div class="text-body-2 text-medium-emphasis mt-1">JPG, PNG or WEBP</div>
    </v-card>

    <v-btn
      v-else
      variant="flat"
      color="primary"
      :prepend-icon="store.hasImage ? 'mdi-image-plus' : 'mdi-upload'"
      class="text-none"
      @click="openFilePicker"
    >
      {{ store.hasImage ? 'Upload New' : 'Upload Image' }}
    </v-btn>
  </div>
</template>

<style scoped>
  .upload-card {
    border: 2px dashed rgba(var(--v-theme-primary), 0.3) !important;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    background: rgba(var(--v-theme-primary), 0.05) !important;
    min-width: 300px;
  }

  .upload-card:hover {
    border-color: rgb(var(--v-theme-primary)) !important;
    background: rgba(var(--v-theme-primary), 0.1) !important;
    transform: translateY(-2px);
  }

  .border-dashed {
    border-radius: 12px !important;
  }
</style>
