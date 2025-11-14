import React from 'react';
import ReactDOM from 'react-dom/client';
import { Presentation, Slide } from '../src';
import '../src/styles.css';
import './demo.css';

function DemoPresentation() {
  return (
    <Presentation
      showProgress
      progressPosition="bottom"
      defaultBackground="bg-slate-900"
    >
      {/* Slide 1: Title slide */}
      <Slide transition="slide-right" background="bg-gradient-to-br from-blue-600 to-purple-700">
        <div className="text-center text-white p-12">
          <h1 className="text-7xl font-bold mb-6">Slide Zoom Present</h1>
          <p className="text-3xl opacity-90">Spatial presentations with React</p>
          <p className="text-xl mt-8 opacity-70">Press Space or → to continue</p>
        </div>
      </Slide>

      {/* Slide 2: Explain zoom with visual indicator */}
      <Slide transition="slide-right" background="bg-gradient-to-br from-purple-600 to-pink-600">
        <div className="text-white p-16">
          <h2 className="text-6xl font-bold mb-8">Zoom Transitions</h2>
          <p className="text-3xl mb-12">The next slide is already HERE ➜</p>

          {/* Visual indicator showing where next slide will be */}
          <div className="absolute bottom-16 right-16 border-4 border-yellow-400 rounded-lg p-2">
            <div className="text-yellow-400 text-sm mb-1">← Next slide is here!</div>
            <div className="w-32 h-32 bg-yellow-400 opacity-20 rounded"></div>
          </div>
        </div>
      </Slide>

      {/* Slide 3: This zooms in from bottom-right of previous slide */}
      <Slide
        transition="zoom-in"
        zoomFrom={{ x: 85, y: 75, scale: 0.08 }}
        background="bg-gradient-to-br from-yellow-400 to-orange-500"
      >
        <div className="text-white p-16 text-center">
          <h2 className="text-7xl font-bold mb-8">Zoomed In!</h2>
          <p className="text-4xl">We just zoomed into this slide from the bottom-right corner of the previous slide</p>
          <p className="text-2xl mt-8 opacity-80">The slide was already there - tiny - and we zoomed into it!</p>
        </div>
      </Slide>

      {/* Slide 4: Regular slide transition */}
      <Slide transition="slide-left" background="bg-gradient-to-br from-emerald-500 to-teal-600">
        <div className="text-white p-16">
          <h2 className="text-6xl font-bold mb-8">Multi-Level Zoom</h2>
          <p className="text-3xl mb-8">Next, we'll zoom twice in a row</p>
          <p className="text-2xl opacity-80">This creates a nested effect - zooming deeper into details</p>

          {/* Indicator for next zoom */}
          <div className="absolute top-1/2 right-20 transform -translate-y-1/2">
            <div className="border-4 border-blue-400 rounded-full p-2">
              <div className="w-24 h-24 bg-blue-400 opacity-20 rounded-full"></div>
            </div>
            <div className="text-blue-400 text-sm mt-2 text-center">Level 1 →</div>
          </div>
        </div>
      </Slide>

      {/* Slide 5: First level zoom */}
      <Slide
        transition="zoom-in"
        zoomFrom={{ x: 80, y: 50, scale: 0.12 }}
        background="bg-gradient-to-br from-cyan-500 to-blue-600"
      >
        <div className="text-white p-16 text-center">
          <h2 className="text-6xl font-bold mb-8">Level 1</h2>
          <p className="text-3xl mb-8">We zoomed in once</p>
          <p className="text-2xl opacity-80 mb-12">But there's an even deeper level...</p>

          {/* Indicator for next nested zoom */}
          <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2">
            <div className="text-pink-400 text-sm mb-1 text-center">↓ Level 2</div>
            <div className="border-4 border-pink-400 rounded-lg p-1">
              <div className="w-20 h-20 bg-pink-400 opacity-20 rounded"></div>
            </div>
          </div>
        </div>
      </Slide>

      {/* Slide 6: Second level zoom (nested within previous) */}
      <Slide
        transition="zoom-in"
        zoomFrom={{ x: 50, y: 80, scale: 0.10 }}
        background="bg-gradient-to-br from-pink-500 to-rose-600"
      >
        <div className="text-white p-16 text-center">
          <h2 className="text-7xl font-bold mb-8">Level 2!</h2>
          <p className="text-4xl mb-4">Deep zoom achieved</p>
          <p className="text-2xl opacity-80">This slide was nested inside the previous slide,</p>
          <p className="text-2xl opacity-80">which was nested in the slide before that!</p>
          <div className="mt-12 bg-white bg-opacity-20 p-8 rounded-lg inline-block">
            <p className="text-xl">🎯 This is the "infinite canvas" effect</p>
          </div>
        </div>
      </Slide>

      {/* Slide 7: Back to regular slides */}
      <Slide transition="slide-up" background="bg-gradient-to-br from-indigo-600 to-purple-700">
        <div className="text-white p-16 text-center">
          <h2 className="text-6xl font-bold mb-8">Slide Transitions</h2>
          <p className="text-3xl mb-8">Not everything needs to zoom</p>
          <p className="text-2xl opacity-80">You can mix slide and zoom transitions</p>
          <div className="mt-12 grid grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div className="bg-white bg-opacity-20 p-6 rounded-lg">
              <h3 className="text-2xl mb-2">← → Horizontal</h3>
              <p>slide-left, slide-right</p>
            </div>
            <div className="bg-white bg-opacity-20 p-6 rounded-lg">
              <h3 className="text-2xl mb-2">↑ ↓ Vertical</h3>
              <p>slide-up, slide-down</p>
            </div>
          </div>
        </div>
      </Slide>

      {/* Slide 8: Overview mode */}
      <Slide transition="slide-right" background="bg-gradient-to-br from-green-500 to-emerald-600">
        <div className="text-white p-16 text-center">
          <h2 className="text-6xl font-bold mb-8">Overview Mode</h2>
          <p className="text-4xl mb-8">Press <kbd className="px-4 py-2 bg-white text-green-600 rounded font-mono">Escape</kbd></p>
          <p className="text-2xl opacity-80">See all slides at once</p>
          <p className="text-2xl opacity-80 mt-4">Click any slide to jump to it</p>
        </div>
      </Slide>

      {/* Slide 9: Start of zoom in/out sequence */}
      <Slide transition="slide-right" background="bg-gradient-to-br from-amber-500 to-orange-600">
        <div className="text-white p-16 text-center">
          <h2 className="text-6xl font-bold mb-8">Zoom In & Out</h2>
          <p className="text-3xl mb-8">Let's zoom in deep, then back out</p>
          <p className="text-2xl opacity-80">Next: Zoom in twice →</p>

          {/* Visual indicator for first zoom */}
          <div className="absolute top-1/4 left-1/4">
            <div className="border-4 border-white rounded-lg p-2">
              <div className="w-24 h-24 bg-white opacity-20 rounded"></div>
            </div>
            <div className="text-white text-sm mt-2">Zoom here →</div>
          </div>
        </div>
      </Slide>

      {/* Slide 10: First zoom level */}
      <Slide
        transition="zoom-in"
        zoomFrom={{ x: 25, y: 35, scale: 0.12 }}
        background="bg-gradient-to-br from-violet-600 to-purple-700"
      >
        <div className="text-white p-16 text-center">
          <h2 className="text-6xl font-bold mb-8">First Zoom Level</h2>
          <p className="text-3xl mb-8">One level deep</p>
          <p className="text-2xl opacity-80 mb-12">But we can go deeper...</p>

          {/* Visual indicator for second zoom */}
          <div className="absolute bottom-16 right-16">
            <div className="text-cyan-400 text-sm mb-1 text-right">Deeper →</div>
            <div className="border-4 border-cyan-400 rounded-lg p-2">
              <div className="w-20 h-20 bg-cyan-400 opacity-20 rounded"></div>
            </div>
          </div>
        </div>
      </Slide>

      {/* Slide 11: Second zoom level (deepest) */}
      <Slide
        transition="zoom-in"
        zoomFrom={{ x: 85, y: 75, scale: 0.10 }}
        background="bg-gradient-to-br from-cyan-400 to-blue-500"
      >
        <div className="text-white p-16 text-center">
          <h2 className="text-7xl font-bold mb-8">Deepest Level!</h2>
          <p className="text-4xl mb-4">Two levels deep</p>
          <p className="text-2xl opacity-80 mb-8">This slide is nested within the previous slide,</p>
          <p className="text-2xl opacity-80">which was nested in the slide before that!</p>
          <div className="mt-12 bg-white bg-opacity-20 p-8 rounded-lg inline-block">
            <p className="text-xl">Now let's back out →</p>
          </div>
        </div>
      </Slide>

      {/* Slide 12: Back to root level (non-zoom transition exits nested slides) */}
      <Slide transition="slide-up" background="bg-gradient-to-br from-rose-500 to-pink-600">
        <div className="text-white p-16 text-center">
          <h2 className="text-6xl font-bold mb-8">Back to Root Level</h2>
          <p className="text-3xl mb-8">Using a regular slide transition</p>
          <p className="text-2xl opacity-80">Non-zoom transitions automatically return to the root canvas</p>
          <div className="mt-12 bg-white bg-opacity-20 p-6 rounded-lg inline-block">
            <p className="text-lg">We exited all nested levels and are back at the top level!</p>
          </div>
        </div>
      </Slide>

      {/* Slide 13: Final slide */}
      <Slide transition="slide-left" background="bg-gradient-to-br from-slate-800 to-slate-900">
        <div className="text-white p-16 text-center">
          <h2 className="text-7xl font-bold mb-8">Ready to Build?</h2>
          <p className="text-3xl mb-4">Create your own spatial presentations</p>
          <div className="mt-12 text-xl opacity-70 space-y-2">
            <p>← Press left arrow to go back</p>
            <p>Press Escape to see the overview</p>
            <p>Press Space or → to cycle through again</p>
          </div>
        </div>
      </Slide>
    </Presentation>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <DemoPresentation />
  </React.StrictMode>
);
