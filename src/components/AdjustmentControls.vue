<script lang="ts" setup>
  import { useImageEditorStore } from '@/stores/imageEditor'
  import type { FilterType } from '@/types/editor'

  const store = useImageEditorStore()

  const filters: { label: string; value: FilterType }[] = [
    { label: 'None', value: 'none' },
    { label: 'Grayscale', value: 'grayscale' },
    { label: 'Sepia', value: 'sepia' },
  ]
</script>

<template>
  <div class="d-flex flex-column ga-6">
    <section>
      <div class="text-overline mb-4 text-primary font-weight-bold">Adjustments</div>

      <div class="control-group">
        <div class="d-flex align-center justify-space-between mb-1">
          <div class="text-caption d-flex align-center ga-2">
            <v-icon
              icon="mdi-brightness-6"
              size="small"
              color="primary"
            />
            Brightness
          </div>
          <span class="text-caption font-weight-medium">{{ store.adjustments.brightness }}%</span>
        </div>
        <v-slider
          :model-value="store.adjustments.brightness"
          :min="0"
          :max="200"
          :step="1"
          hide-details
          color="primary"
          @update:model-value="store.setAdjustments({ brightness: Number($event) })"
        />
      </div>

      <div class="control-group mt-4">
        <div class="d-flex align-center justify-space-between mb-1">
          <div class="text-caption d-flex align-center ga-2">
            <v-icon
              icon="mdi-contrast-circle"
              size="small"
              color="primary"
            />
            Contrast
          </div>
          <span class="text-caption font-weight-medium">{{ store.adjustments.contrast }}%</span>
        </div>
        <v-slider
          :model-value="store.adjustments.contrast"
          :min="0"
          :max="200"
          :step="1"
          hide-details
          color="primary"
          @update:model-value="store.setAdjustments({ contrast: Number($event) })"
        />
      </div>

      <div class="control-group mt-4">
        <div class="d-flex align-center justify-space-between mb-1">
          <div class="text-caption d-flex align-center ga-2">
            <v-icon
              icon="mdi-invert-colors"
              size="small"
              color="primary"
            />
            Saturation
          </div>
          <span class="text-caption font-weight-medium">{{ store.adjustments.saturation }}%</span>
        </div>
        <v-slider
          :model-value="store.adjustments.saturation"
          :min="0"
          :max="200"
          :step="1"
          hide-details
          color="primary"
          @update:model-value="store.setAdjustments({ saturation: Number($event) })"
        />
      </div>
    </section>

    <v-divider />

    <section>
      <div class="text-overline mb-4 text-primary font-weight-bold">Filters</div>
      <v-btn-toggle
        :model-value="store.filter"
        mandatory
        color="primary"
        variant="tonal"
        class="w-100 filter-toggle"
        @update:model-value="store.setFilter($event as FilterType)"
      >
        <v-btn
          v-for="item in filters"
          :key="item.value"
          :value="item.value"
          class="flex-grow-1 mx-2"
          size="small"
        >
          {{ item.label }}
        </v-btn>
      </v-btn-toggle>
    </section>

    <v-divider />

    <section class="d-flex flex-column ga-3">
      <v-btn
        block
        variant="flat"
        color="secondary"
        prepend-icon="mdi-eye-outline"
        :disabled="!store.hasImage"
        @mousedown="store.setShowOriginal(true)"
        @mouseup="store.setShowOriginal(false)"
        @mouseleave="store.setShowOriginal(false)"
        @touchstart.prevent="store.setShowOriginal(true)"
        @touchend.prevent="store.setShowOriginal(false)"
      >
        Hold to compare
      </v-btn>

      <v-btn
        block
        variant="outlined"
        color="error"
        prepend-icon="mdi-restore"
        :disabled="!store.hasImage"
        @click="store.resetEdits()"
      >
        Reset all edits
      </v-btn>
    </section>
  </div>
</template>

<style scoped>
  .control-group {
    padding: 4px 0;
  }

  .filter-toggle {
    height: 36px !important;
  }

  :deep(.v-btn-toggle .v-btn) {
    border-radius: 4px !important;
  }
</style>
