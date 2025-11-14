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
          <p className="text-3xl opacity-90">A spatial presentation framework for React</p>
          <p className="text-xl mt-8 opacity-70">Press Space or → to continue</p>
        </div>
      </Slide>

      {/* Slide 2: Features slide */}
      <Slide transition="slide-left" background="bg-gradient-to-br from-emerald-500 to-teal-600">
        <div className="text-white p-16 max-w-4xl">
          <h2 className="text-6xl font-bold mb-8">Features</h2>
          <ul className="text-3xl space-y-4">
            <li className="flex items-start">
              <span className="mr-4">✓</span>
              <span>Smooth spatial transitions</span>
            </li>
            <li className="flex items-start">
              <span className="mr-4">✓</span>
              <span>Zoom in/out effects</span>
            </li>
            <li className="flex items-start">
              <span className="mr-4">✓</span>
              <span>Overview mode (press Escape)</span>
            </li>
            <li className="flex items-start">
              <span className="mr-4">✓</span>
              <span>Keyboard navigation</span>
            </li>
          </ul>
        </div>
      </Slide>

      {/* Slide 3: Transition to zoom example */}
      <Slide transition="slide-down" background="bg-gradient-to-br from-orange-500 to-red-600">
        <div className="text-white p-16 text-center">
          <h2 className="text-6xl font-bold mb-8">Let's explore zoom transitions</h2>
          <div className="relative w-full max-w-2xl mx-auto h-64 border-4 border-white rounded-lg p-8">
            <p className="text-2xl mb-4">This is our current view</p>
            <div className="absolute bottom-8 right-8 w-24 h-24 bg-purple-600 rounded-full flex items-center justify-center text-sm border-4 border-white">
              Next slide is here
            </div>
          </div>
          <p className="text-xl mt-8 opacity-80">Watch as we zoom into that circle →</p>
        </div>
      </Slide>

      {/* Slide 4: Zoom in example */}
      <Slide
        transition="zoom-in"
        zoomFrom={{ x: 80, y: 65, scale: 0.12 }}
        background="bg-gradient-to-br from-purple-600 to-pink-600"
      >
        <div className="text-white p-16 text-center">
          <h2 className="text-6xl font-bold mb-8">Zoomed In!</h2>
          <p className="text-3xl">We just zoomed into this slide from a small circle on the previous slide</p>
          <div className="mt-12 grid grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div className="bg-white bg-opacity-20 p-6 rounded-lg">
              <h3 className="text-2xl font-bold mb-2">Detail 1</h3>
              <p className="text-lg">More information here</p>
            </div>
            <div className="bg-white bg-opacity-20 p-6 rounded-lg">
              <h3 className="text-2xl font-bold mb-2">Detail 2</h3>
              <p className="text-lg">And here as well</p>
            </div>
          </div>
        </div>
      </Slide>

      {/* Slide 5: Another level deeper */}
      <Slide transition="slide-up" background="bg-gradient-to-br from-cyan-500 to-blue-600">
        <div className="text-white p-16 text-center">
          <h2 className="text-6xl font-bold mb-8">Going Deeper</h2>
          <p className="text-3xl mb-8">Let's zoom in even further</p>
          <div className="grid grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white bg-opacity-20 p-8 rounded-lg h-40 flex items-center justify-center">
              <span className="text-2xl">Topic A</span>
            </div>
            <div className="bg-white bg-opacity-20 p-8 rounded-lg h-40 flex items-center justify-center">
              <span className="text-2xl">Topic B</span>
            </div>
            <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-8 rounded-lg h-40 flex items-center justify-center border-4 border-white">
              <span className="text-2xl font-bold">Focus Here</span>
            </div>
          </div>
        </div>
      </Slide>

      {/* Slide 6: Deep zoom */}
      <Slide
        transition="zoom-in"
        zoomFrom={{ x: 75, y: 60, scale: 0.15 }}
        background="bg-gradient-to-br from-yellow-400 to-orange-500"
      >
        <div className="text-white p-16 text-center">
          <h2 className="text-7xl font-bold mb-8">Deep Focus</h2>
          <p className="text-4xl">This is a detailed view of our focus area</p>
          <div className="mt-12 bg-white bg-opacity-30 p-8 rounded-lg max-w-2xl mx-auto">
            <p className="text-2xl leading-relaxed">
              Notice how we zoomed into the bottom-right box from the previous slide.
              This creates a sense of drilling down into details.
            </p>
          </div>
        </div>
      </Slide>

      {/* Slide 7: Zoom out example */}
      <Slide
        transition="zoom-out"
        zoomFrom={{ x: 50, y: 50, scale: 8 }}
        background="bg-gradient-to-br from-indigo-600 to-purple-700"
      >
        <div className="text-white p-16 text-center">
          <h2 className="text-6xl font-bold mb-8">Zooming Out</h2>
          <p className="text-3xl">We can also zoom out to show the bigger picture</p>
          <div className="mt-12 max-w-3xl mx-auto">
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div
                  key={i}
                  className="bg-white bg-opacity-20 p-6 rounded-lg aspect-square flex items-center justify-center text-xl"
                >
                  {i}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Slide>

      {/* Slide 8: All directions */}
      <Slide transition="slide-right" background="bg-gradient-to-br from-pink-500 to-rose-600">
        <div className="text-white p-16 text-center">
          <h2 className="text-6xl font-bold mb-8">Multiple Transitions</h2>
          <p className="text-3xl mb-8">Slides can transition in any direction:</p>
          <div className="grid grid-cols-2 gap-8 max-w-3xl mx-auto text-2xl">
            <div className="bg-white bg-opacity-20 p-6 rounded-lg">
              ← Slide Left
            </div>
            <div className="bg-white bg-opacity-20 p-6 rounded-lg">
              → Slide Right
            </div>
            <div className="bg-white bg-opacity-20 p-6 rounded-lg">
              ↑ Slide Up
            </div>
            <div className="bg-white bg-opacity-20 p-6 rounded-lg">
              ↓ Slide Down
            </div>
          </div>
        </div>
      </Slide>

      {/* Slide 9: Overview mode */}
      <Slide transition="slide-up" background="bg-gradient-to-br from-green-500 to-emerald-600">
        <div className="text-white p-16 text-center">
          <h2 className="text-6xl font-bold mb-8">Overview Mode</h2>
          <p className="text-4xl mb-8">Press <kbd className="px-4 py-2 bg-white text-green-600 rounded font-mono">Escape</kbd> to see all slides</p>
          <p className="text-2xl opacity-80">Click any slide to jump to it</p>
          <p className="text-2xl opacity-80 mt-4">Press Escape again to return to presentation mode</p>
        </div>
      </Slide>

      {/* Slide 10: Final slide */}
      <Slide transition="zoom-in" zoomFrom={{ x: 50, y: 50, scale: 0.05 }} background="bg-gradient-to-br from-slate-800 to-slate-900">
        <div className="text-white p-16 text-center">
          <h2 className="text-7xl font-bold mb-8">Thank You!</h2>
          <p className="text-3xl mb-8">Ready to create your own spatial presentations?</p>
          <div className="text-xl opacity-70 space-y-2">
            <p>← Press left arrow to go back</p>
            <p>Press Escape to see the overview</p>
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
