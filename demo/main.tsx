import React from 'react';
import ReactDOM from 'react-dom/client';
import { Presentation, Slide, Fragment } from '../src';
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

      {/* Slide 2: Fragment example */}
      <Slide transition="slide-right" background="bg-gradient-to-br from-green-600 to-teal-600">
        <div className="text-white p-16">
          <h2 className="text-6xl font-bold mb-8">Incremental Reveals</h2>
          <p className="text-3xl mb-8">Press Space to reveal items one by one:</p>
          <div className="text-2xl space-y-4">
            <Fragment index={0} animation="slide-up">
              <div className="flex items-center gap-4">
                <span className="text-4xl">✓</span>
                <span>First point appears</span>
              </div>
            </Fragment>
            <Fragment index={1} animation="slide-up">
              <div className="flex items-center gap-4">
                <span className="text-4xl">✓</span>
                <span>Then the second point</span>
              </div>
            </Fragment>
            <Fragment index={2} animation="slide-up">
              <div className="flex items-center gap-4">
                <span className="text-4xl">✓</span>
                <span>And finally the third point</span>
              </div>
            </Fragment>
            <Fragment index={3} animation="fade">
              <div className="mt-8 bg-white bg-opacity-20 p-6 rounded-lg">
                <p className="text-xl">Each fragment can have its own animation style!</p>
              </div>
            </Fragment>
          </div>
        </div>
      </Slide>

      {/* Slide 3: Vertical transitions intro */}
      <Slide transition="slide-right" background="bg-gradient-to-br from-purple-600 to-indigo-700">
        <div className="text-white p-16 text-center">
          <h2 className="text-6xl font-bold mb-8">Vertical Transitions</h2>
          <p className="text-3xl mb-8">Slides can move in any direction</p>
          <div className="flex justify-center gap-12 mt-16">
            <div className="text-center">
              <div className="text-7xl mb-4">↑</div>
              <p className="text-2xl">slide-up</p>
            </div>
            <div className="text-center">
              <div className="text-7xl mb-4">↓</div>
              <p className="text-2xl">slide-down</p>
            </div>
          </div>
          <p className="text-xl mt-12 opacity-70">Press Space to slide down ↓</p>
        </div>
      </Slide>

      {/* Slide 4: Slide down demo */}
      <Slide transition="slide-down" background="bg-gradient-to-br from-pink-600 to-rose-700">
        <div className="text-white p-16 text-center">
          <h2 className="text-6xl font-bold mb-8">Sliding Down</h2>
          <p className="text-3xl mb-8">This slide came from above</p>
          <div className="text-7xl my-12">⬇️</div>
          <p className="text-2xl opacity-80">Great for showing hierarchy or progression</p>
          <p className="text-xl mt-12 opacity-70">Press Space to slide up ↑</p>
        </div>
      </Slide>

      {/* Slide 5: Slide up demo */}
      <Slide transition="slide-up" background="bg-gradient-to-br from-cyan-600 to-blue-700">
        <div className="text-white p-16 text-center">
          <h2 className="text-6xl font-bold mb-8">Sliding Up</h2>
          <p className="text-3xl mb-8">This slide came from below</p>
          <div className="text-7xl my-12">⬆️</div>
          <p className="text-2xl opacity-80">Perfect for reveals and emphasis</p>
          <p className="text-xl mt-12 opacity-70">Press Space to continue →</p>
        </div>
      </Slide>

      {/* Slide 6: Image on left, content on right */}
      <Slide transition="slide-right" background="bg-gradient-to-br from-indigo-600 to-blue-700">
        <div className="flex items-center h-full p-12 gap-8">
          <div style={{ flex: '1.4' }} className="h-full flex items-center">
            <img
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80"
              alt="Earth from space"
              className="w-full h-full object-cover rounded-xl shadow-2xl"
              style={{ maxHeight: '90vh' }}
            />
          </div>
          <div style={{ flex: '1' }} className="text-white">
            <h2 className="text-5xl font-bold mb-6">Common Layouts</h2>
            <p className="text-xl mb-5">Image on left, content on right:</p>
            <ul className="text-lg space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-2xl">🌍</span>
                <span>Perfect for showcasing visuals</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">📊</span>
                <span>Great for data visualization</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">✨</span>
                <span>Keeps audience engaged</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">🎯</span>
                <span>Clean and professional</span>
              </li>
            </ul>
          </div>
        </div>
      </Slide>

      {/* Slide 7: Content on left, image on right */}
      <Slide transition="slide-left" background="bg-gradient-to-br from-emerald-600 to-teal-700">
        <div className="flex items-center h-full p-12 gap-8">
          <div style={{ flex: '1' }} className="text-white">
            <h2 className="text-5xl font-bold mb-6">Reverse Layout</h2>
            <p className="text-xl mb-5">Content on left, image on right:</p>
            <ul className="text-lg space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-2xl">🔄</span>
                <span>Mix layouts for variety</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">🎨</span>
                <span>Break visual monotony</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">📱</span>
                <span>Works with any content type</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">💡</span>
                <span>Flexible and responsive</span>
              </li>
            </ul>
          </div>
          <div style={{ flex: '1.4' }} className="h-full flex items-center">
            <img
              src="https://images.unsplash.com/photo-1639322537228-f710d846310a?w=1200&q=80"
              alt="Code on screen"
              className="w-full h-full object-cover rounded-xl shadow-2xl"
              style={{ maxHeight: '90vh' }}
            />
          </div>
        </div>
      </Slide>

      {/* Slide 5: Explain zoom with visual indicator */}
      <Slide transition="slide-right" background="bg-gradient-to-br from-purple-600 to-pink-600">
        <div className="text-white p-16">
          <h2 className="text-6xl font-bold mb-8">Zoom Transitions</h2>
          <p className="text-3xl mb-12">The next slide is already HERE ➜</p>
        </div>
      </Slide>

      {/* Slide 6: This zooms in from bottom-right of previous slide */}
      <Slide
        transition="zoom-in"
        zoomFrom={{ x: 85, y: 35, scale: 0.05 }}
        background="bg-gradient-to-br from-yellow-400 to-orange-500"
      >
        <div className="text-white p-16 text-center">
          <h2 className="text-7xl font-bold mb-8">Zoomed In!</h2>
          <p className="text-4xl">We just zoomed into this slide from the bottom-right corner of the previous slide</p>
          <p className="text-2xl mt-8 opacity-80">The slide was already there - tiny - and we zoomed into it!</p>
        </div>
      </Slide>

      {/* Slide 7: Regular slide transition */}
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

      {/* Slide 8: First level zoom */}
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

      {/* Slide 9: Second level zoom (nested within previous) */}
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

      {/* Slide 10: Back to regular slides */}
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

      {/* Slide 11: Overview mode */}
      <Slide transition="slide-right" background="bg-gradient-to-br from-green-500 to-emerald-600">
        <div className="text-white p-16 text-center">
          <h2 className="text-6xl font-bold mb-8">Overview Mode</h2>
          <p className="text-4xl mb-8">Press <kbd className="px-4 py-2 bg-white text-green-600 rounded font-mono">Escape</kbd></p>
          <p className="text-2xl opacity-80">See all slides at once</p>
          <p className="text-2xl opacity-80 mt-4">Click any slide to jump to it</p>
        </div>
      </Slide>

      {/* Slide 12: Start at deepest level (root slide, but conceptually deep) */}
      <Slide transition="slide-right" background="bg-gradient-to-br from-cyan-400 to-blue-500">
        <div className="text-white p-16 text-center">
          <h2 className="text-7xl font-bold mb-8">Deep Detail View</h2>
          <p className="text-4xl mb-4">Starting deep in the details</p>
          <p className="text-2xl opacity-80 mb-8">Imagine we're zoomed into a tiny part of a bigger picture</p>
          <div className="mt-12 bg-white bg-opacity-20 p-8 rounded-lg inline-block">
            <p className="text-xl">Press → to zoom out and see the context</p>
          </div>
        </div>
      </Slide>

      {/* Slide 13: Zoom out to first level (this slide contains the previous slide tiny) */}
      <Slide
        transition="zoom-out"
        zoomFrom={{ x: 70, y: 60, scale: 0.12 }}
        background="bg-gradient-to-br from-violet-600 to-purple-700"
      >
        <div className="text-white p-16 text-center">
          <h2 className="text-6xl font-bold mb-8">Medium Context</h2>
          <p className="text-3xl mb-8">Zoomed out one level</p>
          <p className="text-2xl opacity-80">The previous slide was just a small detail here →</p>
          <p className="text-xl opacity-60 mt-8">Press → to zoom out further</p>
        </div>
      </Slide>

      {/* Slide 14: Zoom out to overview level (this contains previous slide tiny) */}
      <Slide
        transition="zoom-out"
        zoomFrom={{ x: 50, y: 50, scale: 0.15 }}
        background="bg-gradient-to-br from-amber-500 to-orange-600"
      >
        <div className="text-white p-16 text-center">
          <h2 className="text-6xl font-bold mb-8">Full Overview</h2>
          <p className="text-3xl mb-8">Complete picture revealed!</p>
          <p className="text-2xl opacity-80">Both previous slides were nested details within this view</p>
          <div className="mt-12 bg-white bg-opacity-20 p-6 rounded-lg inline-block max-w-2xl">
            <p className="text-lg">This demonstrates backing out from details to see the bigger picture</p>
          </div>
        </div>
      </Slide>

      {/* Slide 15: Return to regular slides */}
      <Slide transition="slide-up" background="bg-gradient-to-br from-rose-500 to-pink-600">
        <div className="text-white p-16 text-center">
          <h2 className="text-6xl font-bold mb-8">Back to Root Level</h2>
          <p className="text-3xl mb-8">Using a regular slide transition</p>
          <p className="text-2xl opacity-80">We've now seen both zoom-in and zoom-out sequences!</p>
        </div>
      </Slide>

      {/* Slide 16: Final slide */}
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
