# Image Editor — Design Notes

## Operation model

Edits are stored as a **declarative document** in the Pinia store, not baked into the original pixels:

- `originalUrl` — blob URL to the untouched source file.
- `crop` — pixel rectangle `{ x, y, width, height }` relative to the source image’s natural dimensions.
- `adjustments` — `{ brightness, contrast, saturation }` values (100 as neutral).
- `filter` — `'none' | 'grayscale' | 'sepia'`.

The preview and export both run through the same `renderDocument()` pipeline:

1. Load original image (cached for performance).
2. Apply crop via `drawImage` source rectangle.
3. Apply CSS filters to the canvas context.
4. Output the final canvas.

## Crop Implementation

[Cropper.js v2](https://fengyuanchen.github.io/cropperjs/) handles the interactive cropping interface. When a crop is applied:

- The selection box coordinates are mapped from the cropper's canvas space to the natural image pixel space.
- Only the resulting rectangle is stored.
- The UI switches back to "adjust" mode to show the cropped result.

## Performance Optimizations

- **Debounced Rendering**: Preview renders are debounced to maintain 60fps responsiveness during rapid slider adjustments.
- **Image Caching**: Source images are cached as `HTMLImageElement` to avoid redundant blob loading and decoding.
- **Canvas Reuse**: Efficiently manages canvas state to minimize memory overhead.

## Trade-offs

| Choice                     | Why                                                                                                 |
| -------------------------- | --------------------------------------------------------------------------------------------------- |
| Canvas preview vs CSS-only | Canvas keeps preview consistent with export; ensures "what you see is what you get".                |
| Pinia document store       | Single source of truth for the entire editor state, enabling easy A/B comparison with the original. |
| Material Design (Vuetify)  | Provides a professional, accessible, and themeable UI foundation.                                   |
| Single PNG Export          | Simplified workflow for standard web image editing needs.                                           |

## Run

```bash
npm i && npm run dev
```
