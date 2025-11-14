# Slide Zoom Present

A React-based presentation framework with smooth spatial transitions and zoom effects, inspired by Prezi-style presentations.

## Features

- 🎨 **Spatial Transitions**: Slide left, right, up, down with smooth animations
- 🔍 **Zoom Effects**: Zoom in/out to create depth and focus on specific content
- 🗺️ **Overview Mode**: Press Escape to see all slides at once and jump to any slide
- ⌨️ **Keyboard Navigation**: Simple keyboard controls (Space/Arrow keys)
- 📊 **Progress Indicator**: Built-in progress bar and slide counter
- 🎯 **Percentage-based Positioning**: Responsive zoom targeting using percentage coordinates
- 💅 **Styled with Tailwind CSS**: Beautiful default styling with full customization
- ⚡ **Powered by Framer Motion**: Smooth, performant animations

## Installation

```bash
npm install slide-zoom-present
```

## Quick Start

```tsx
import { Presentation, Slide } from 'slide-zoom-present';
import 'slide-zoom-present/styles.css';

function MyPresentation() {
  return (
    <Presentation showProgress>
      <Slide transition="slide-right" background="bg-blue-500">
        <h1>Welcome to my presentation</h1>
      </Slide>

      <Slide transition="zoom-in" zoomFrom={{ x: 80, y: 20, scale: 0.1 }}>
        <h1>This slide zooms in from the top-right</h1>
      </Slide>

      <Slide transition="slide-left">
        <h1>Back to sliding</h1>
      </Slide>
    </Presentation>
  );
}
```

## API Reference

### `<Presentation>`

The main wrapper component for your presentation.

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | required | Slide components |
| `defaultBackground` | `string` | `'bg-white'` | Default Tailwind background class |
| `showProgress` | `boolean` | `true` | Show/hide progress indicator |
| `progressPosition` | `'top' \| 'bottom'` | `'bottom'` | Position of progress bar |
| `onSlideChange` | `(current: number, total: number) => void` | - | Callback when slide changes |
| `className` | `string` | `''` | Additional CSS classes |

### `<Slide>`

Individual slide component.

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | required | Slide content |
| `transition` | `TransitionType` | `'slide-right'` | Type of transition to this slide |
| `zoomFrom` | `ZoomPosition` | - | For zoom-in: position on previous slide |
| `zoomTo` | `ZoomPosition` | - | For zoom-out: position for next slide |
| `background` | `string` | `'bg-white'` | Tailwind background class |
| `className` | `string` | `''` | Additional CSS classes |

### Transition Types

- `'slide-left'`: Slide from right to left
- `'slide-right'`: Slide from left to right
- `'slide-up'`: Slide from bottom to top
- `'slide-down'`: Slide from top to bottom
- `'zoom-in'`: Zoom into the slide from a small point
- `'zoom-out'`: Zoom out from the slide

### Zoom Position

The `ZoomPosition` interface defines where a slide appears/zooms from:

```typescript
interface ZoomPosition {
  x: number;        // 0-100 (percentage from left)
  y: number;        // 0-100 (percentage from top)
  scale?: number;   // Optional initial scale (default: 0.1 for zoom-in)
}
```

#### Example

```tsx
// Zoom in from top-right corner (80% from left, 20% from top)
<Slide
  transition="zoom-in"
  zoomFrom={{ x: 80, y: 20, scale: 0.1 }}
>
  <h1>Content</h1>
</Slide>
```

## Keyboard Controls

- **Space** or **Right Arrow**: Next slide
- **Left Arrow**: Previous slide
- **Escape**: Toggle overview mode

In overview mode:
- Click any slide to jump to it
- Press **Escape** again to return to presentation

## Advanced Examples

### Multi-level Zoom

Create a drill-down effect by zooming in multiple times:

```tsx
<Presentation>
  <Slide transition="slide-right">
    <div>
      <h1>Overview</h1>
      <div style={{ position: 'absolute', top: '20%', right: '20%' }}>
        <small>Detail A</small>
      </div>
    </div>
  </Slide>

  <Slide transition="zoom-in" zoomFrom={{ x: 80, y: 20, scale: 0.1 }}>
    <h1>Detail A - Zoomed In</h1>
  </Slide>

  <Slide transition="zoom-in" zoomFrom={{ x: 50, y: 70, scale: 0.15 }}>
    <h1>Even Deeper Detail</h1>
  </Slide>
</Presentation>
```

### Custom Backgrounds

Use Tailwind's gradient utilities or custom classes:

```tsx
<Slide
  transition="slide-right"
  background="bg-gradient-to-br from-purple-600 to-blue-500"
>
  <h1 className="text-white">Beautiful Gradient</h1>
</Slide>
```

### Slide Change Callback

Track presentation progress:

```tsx
<Presentation
  onSlideChange={(current, total) => {
    console.log(`Slide ${current + 1} of ${total}`);
  }}
>
  {/* slides */}
</Presentation>
```

## Development

### Running the Demo

```bash
# Clone the repository
git clone <your-repo-url>
cd slide-zoom-present

# Install dependencies
npm install

# Run the demo
npm run dev
```

### Building the Library

```bash
npm run build
```

This creates a `dist/` folder with the compiled library.

## Tech Stack

- **React 18**: UI framework
- **TypeScript**: Type safety
- **Framer Motion**: Smooth animations
- **Tailwind CSS**: Styling
- **Vite**: Build tool

## Browser Support

Modern browsers with ES2020 support:
- Chrome/Edge 80+
- Firefox 75+
- Safari 13.1+

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
