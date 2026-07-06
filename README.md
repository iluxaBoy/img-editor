# PixFix Editor

A modern, responsive web-based image editor built with Vue 3, Vuetify, and Cropper.js.

## Features

- **Non-destructive Editing**: Adjustments and crops are applied to a preview canvas, leaving the original source untouched.
- **Image Adjustments**: Fine-tune brightness, contrast, and saturation.
- **Creative Filters**: Apply grayscale or sepia filters instantly.
- **Interactive Cropping**: Precise cropping using Cropper.js v2.
- **Responsive UI**: A professional split-screen layout with dark/light mode support.
- **High-Quality Export**: Download your final result as a high-resolution PNG.

## Tech Stack

- **Framework**: Vue 3 (Composition API)
- **Styling**: Vuetify 3 (Material Design)
- **State Management**: Pinia
- **Image Processing**: HTML5 Canvas
- **Cropping**: Cropper.js v2
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js (v22.18.0 or higher)

### Installation

1. Clone the repository:
   ```sh
   git clone <repository-url>
   ```
2. Install dependencies:
   ```sh
   npm install
   ```

### Development

Start the development server:
```sh
npm run dev
```

### Build

Compile and minify for production:
```sh
npm run build
```

### Linting & Formatting

Run linting checks:
```sh
npm run lint
```

Format code with Prettier:
```sh
npm run format
```
