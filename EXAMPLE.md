# Usage Example

## Installing in Another Project

Once published to npm, install the package:

```bash
npm install slide-zoom-present
```

## Basic Example

```tsx
// App.tsx
import { Presentation, Slide } from 'slide-zoom-present';
import 'slide-zoom-present/styles.css';

function App() {
  return (
    <Presentation showProgress>
      <Slide transition="slide-right" background="bg-blue-500">
        <div className="text-white text-center p-12">
          <h1 className="text-6xl font-bold">Welcome</h1>
          <p className="text-2xl mt-4">Press Space to continue</p>
        </div>
      </Slide>

      <Slide transition="slide-left" background="bg-green-500">
        <div className="text-white text-center p-12">
          <h1 className="text-6xl font-bold">Second Slide</h1>
        </div>
      </Slide>
    </Presentation>
  );
}

export default App;
```

## Zoom Transition Example

```tsx
import { Presentation, Slide } from 'slide-zoom-present';
import 'slide-zoom-present/styles.css';

function ZoomPresentation() {
  return (
    <Presentation>
      <Slide background="bg-purple-600">
        <div className="text-white p-16">
          <h1 className="text-6xl">Overview</h1>
          {/* Position something at 80% from left, 30% from top */}
          <div
            className="absolute text-sm"
            style={{ left: '80%', top: '30%' }}
          >
            Detail here
          </div>
        </div>
      </Slide>

      {/* Zoom into that detail */}
      <Slide
        transition="zoom-in"
        zoomFrom={{ x: 80, y: 30, scale: 0.1 }}
        background="bg-pink-600"
      >
        <div className="text-white p-16 text-center">
          <h1 className="text-6xl">Zoomed Detail View</h1>
          <p className="text-2xl mt-4">We just zoomed in!</p>
        </div>
      </Slide>
    </Presentation>
  );
}
```

## All Transition Types

```tsx
<Presentation>
  {/* Horizontal slides */}
  <Slide transition="slide-right">Content</Slide>
  <Slide transition="slide-left">Content</Slide>

  {/* Vertical slides */}
  <Slide transition="slide-down">Content</Slide>
  <Slide transition="slide-up">Content</Slide>

  {/* Zoom transitions */}
  <Slide
    transition="zoom-in"
    zoomFrom={{ x: 75, y: 25, scale: 0.1 }}
  >
    Content
  </Slide>

  <Slide
    transition="zoom-out"
    zoomFrom={{ x: 50, y: 50, scale: 10 }}
  >
    Content
  </Slide>
</Presentation>
```

## With Tailwind CSS

If you're using Tailwind in your project, you can use any Tailwind classes:

```tsx
<Slide background="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
  <div className="text-white">
    <h1 className="text-7xl font-black">Beautiful Gradients</h1>
  </div>
</Slide>
```

## Custom Styling

Override styles with your own classes:

```tsx
<Slide className="custom-slide" background="bg-transparent">
  <div className="your-custom-content">
    {/* Your content */}
  </div>
</Slide>
```

## Tracking Slide Changes

```tsx
function App() {
  const handleSlideChange = (current: number, total: number) => {
    console.log(`Now on slide ${current + 1} of ${total}`);
    // Track analytics, update URL, etc.
  };

  return (
    <Presentation onSlideChange={handleSlideChange}>
      {/* slides */}
    </Presentation>
  );
}
```

## Running the Built-in Demo

To see all features in action:

```bash
git clone <repo-url>
cd slide-zoom-present
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

## Keyboard Shortcuts Reference

- **Space** or **→**: Next slide
- **←**: Previous slide
- **Escape**: Toggle overview mode

In overview mode, click any slide to jump to it.
