<script lang="ts" setup>
  import { useTheme } from 'vuetify'
  import AdjustmentControls from '@/components/AdjustmentControls.vue'
  import EditorToolbar from '@/components/EditorToolbar.vue'
  import FileUploader from '@/components/FileUploader.vue'
  import ImageCropper from '@/components/ImageCropper.vue'
  import ImagePreview from '@/components/ImagePreview.vue'
  import { useImageEditorStore } from '@/stores/imageEditor'

  const store = useImageEditorStore()
  const theme = useTheme()

  function toggleTheme() {
    theme.global.name.value = theme.global.current.value.dark ? 'light' : 'dark'
  }
</script>

<template>
  <v-app>
    <v-app-bar
      elevation="1"
      density="comfortable"
    >
      <v-app-bar-title class="font-weight-bold">
        <v-icon
          icon="mdi-image-edit-outline"
          class="me-2"
          color="primary"
        />
        PixFix Editor
      </v-app-bar-title>

      <v-spacer />

      <div class="d-flex align-center ga-2 px-4">
        <v-btn
          icon
          variant="text"
          @click="toggleTheme"
        >
          <v-icon
            :icon="theme.global.current.value.dark ? 'mdi-brightness-4' : 'mdi-brightness-7'"
          />
        </v-btn>

        <v-divider
          vertical
          inset
          class="mx-2"
        />

        <FileUploader />
      </div>
    </v-app-bar>

    <v-main class="bg-background">
      <v-container
        fluid
        class="fill-height pa-0"
      >
        <v-row
          no-gutters
          class="fill-height"
        >
          <v-col
            cols="12"
            md="8"
            lg="9"
            class="d-flex flex-column"
          >
            <div class="flex-grow-1 d-flex align-center justify-center pa-4 pa-md-8">
              <ImageCropper v-if="store.mode === 'crop' && store.hasImage" />
              <ImagePreview v-else />
            </div>
          </v-col>

          <v-col
            cols="12"
            md="4"
            lg="3"
            class="border-s"
          >
            <v-sheet
              class="fill-height overflow-y-auto pa-4"
              color="surface"
            >
              <div class="d-flex flex-column ga-4">
                <EditorToolbar />
                <AdjustmentControls />
              </div>
            </v-sheet>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<style>
  html {
    overflow-y: auto !important;
  }

  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: transparent;
  }

  ::-webkit-scrollbar-thumb {
    background: rgba(128, 128, 128, 0.3);
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: rgba(128, 128, 128, 0.5);
  }
</style>
