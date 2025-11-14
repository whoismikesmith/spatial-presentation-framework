import { ReactElement, useState, Children, useCallback, isValidElement, ReactNode, useMemo } from 'react';
import { motion } from 'framer-motion';
import { PresentationProps, SlideProps } from '../types';
import { useKeyboardNavigation } from '../hooks/useKeyboardNavigation';
import { ProgressIndicator } from './ProgressIndicator';

interface SlideLayout {
  index: number;
  x: number;
  y: number;
  scale: number;
  element: ReactNode;
}

/**
 * Main presentation wrapper component
 */
export function Presentation({
  children,
  defaultBackground = 'bg-white',
  showProgress = true,
  progressPosition = 'bottom',
  onSlideChange,
  className = '',
}: PresentationProps): ReactElement {
  const slides = Children.toArray(children).filter(isValidElement);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isOverviewMode, setIsOverviewMode] = useState(false);

  const totalSlides = slides.length;

  // Helper to safely get slide props
  const getSlideProps = (element: ReactNode): Partial<SlideProps> => {
    if (isValidElement<SlideProps>(element)) {
      return element.props;
    }
    return {};
  };

  // Build spatial layout for all slides
  const slideLayouts = useMemo((): SlideLayout[] => {
    const layouts: SlideLayout[] = [];
    const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 1920;
    const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 1080;

    for (let i = 0; i < slides.length; i++) {
      const slideProps = getSlideProps(slides[i]);
      const transition = slideProps.transition || 'slide-right';

      // For the first slide, position at origin
      if (i === 0) {
        layouts.push({
          index: i,
          x: 0,
          y: 0,
          scale: 1,
          element: slides[i],
        });
        continue;
      }

      // Calculate position based on transition from previous slide
      const prevLayout = layouts[i - 1];
      let newX = 0;
      let newY = 0;
      let newScale = 1;

      switch (transition) {
        case 'slide-right':
          newX = prevLayout.x + viewportWidth;
          newY = prevLayout.y;
          newScale = 1;
          break;
        case 'slide-left':
          newX = prevLayout.x - viewportWidth;
          newY = prevLayout.y;
          newScale = 1;
          break;
        case 'slide-down':
          newX = prevLayout.x;
          newY = prevLayout.y + viewportHeight;
          newScale = 1;
          break;
        case 'slide-up':
          newX = prevLayout.x;
          newY = prevLayout.y - viewportHeight;
          newScale = 1;
          break;
        case 'zoom-in': {
          // This slide is nested within the previous slide
          const zoomFrom = slideProps.zoomFrom;
          if (zoomFrom) {
            const zoomScale = zoomFrom.scale || 0.1;
            // Calculate offset from parent's center (in percentage)
            const offsetXPercent = (zoomFrom.x - 50) / 100;
            const offsetYPercent = (zoomFrom.y - 50) / 100;

            // Position relative to parent
            // The child appears at the zoom position on the parent
            // Parent center is at (prevLayout.x + vw/2, prevLayout.y + vh/2)
            newX = prevLayout.x + offsetXPercent * viewportWidth;
            newY = prevLayout.y + offsetYPercent * viewportHeight;
            newScale = zoomScale;
          } else {
            // Fallback to center zoom
            newX = prevLayout.x;
            newY = prevLayout.y;
            newScale = 0.1;
          }
          break;
        }
        case 'zoom-out': {
          // This slide contains the previous slide
          const zoomFrom = slideProps.zoomFrom;
          if (zoomFrom) {
            const zoomScale = zoomFrom.scale || 10;
            const offsetXPercent = (zoomFrom.x - 50) / 100;
            const offsetYPercent = (zoomFrom.y - 50) / 100;

            // Calculate where this slide should be so prev slide appears at zoomFrom position
            newX = prevLayout.x - offsetXPercent * viewportWidth;
            newY = prevLayout.y - offsetYPercent * viewportHeight;
            newScale = 1 / zoomScale;
          } else {
            newX = prevLayout.x;
            newY = prevLayout.y;
            newScale = 0.1;
          }
          break;
        }
        default:
          newX = prevLayout.x + viewportWidth;
          newY = prevLayout.y;
          newScale = 1;
      }

      layouts.push({
        index: i,
        x: newX,
        y: newY,
        scale: newScale,
        element: slides[i],
      });
    }

    return layouts;
  }, [slides]);

  const goToSlide = useCallback((index: number) => {
    if (index < 0 || index >= totalSlides) return;
    setCurrentSlide(index);
    onSlideChange?.(index, totalSlides);
  }, [totalSlides, onSlideChange]);

  const nextSlide = useCallback(() => {
    if (isOverviewMode) {
      setIsOverviewMode(false);
    } else if (currentSlide < totalSlides - 1) {
      setCurrentSlide(currentSlide + 1);
      onSlideChange?.(currentSlide + 1, totalSlides);
    }
  }, [currentSlide, totalSlides, isOverviewMode, onSlideChange]);

  const previousSlide = useCallback(() => {
    if (isOverviewMode) {
      setIsOverviewMode(false);
    } else if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
      onSlideChange?.(currentSlide - 1, totalSlides);
    }
  }, [currentSlide, isOverviewMode, onSlideChange, totalSlides]);

  const toggleOverview = useCallback(() => {
    setIsOverviewMode(!isOverviewMode);
  }, [isOverviewMode]);

  useKeyboardNavigation({
    onNext: nextSlide,
    onPrevious: previousSlide,
    onToggleOverview: toggleOverview,
  });

  if (isOverviewMode) {
    return (
      <div className={`w-screen h-screen overflow-auto ${defaultBackground} ${className}`}>
        <div className="p-8">
          <div className="grid grid-cols-4 gap-4 auto-rows-fr">
            {slides.map((slide, index) => (
              <button
                key={index}
                onClick={() => {
                  goToSlide(index);
                  setIsOverviewMode(false);
                }}
                className={`
                  relative aspect-video border-2 rounded-lg overflow-hidden
                  transition-all duration-200 hover:scale-105 hover:shadow-xl
                  ${index === currentSlide ? 'border-blue-500 ring-4 ring-blue-300' : 'border-gray-300'}
                `}
              >
                <div className="absolute inset-0 scale-[0.3] origin-top-left pointer-events-none">
                  {slide}
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs py-1 px-2">
                  {index + 1}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Get current slide layout
  const currentLayout = slideLayouts[currentSlide];
  const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 1920;
  const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 1080;

  // Calculate viewport transform to center on current slide
  // Each slide's center is at (layout.x + viewportWidth/2 * layout.scale, layout.y + viewportHeight/2 * layout.scale)
  // We want to move the canvas so this center is at the viewport center (viewportWidth/2, viewportHeight/2)
  // After scaling by 1/layout.scale

  const slideVisualCenterX = currentLayout.x + (viewportWidth / 2) * currentLayout.scale;
  const slideVisualCenterY = currentLayout.y + (viewportHeight / 2) * currentLayout.scale;

  const cameraScale = 1 / currentLayout.scale;

  // After camera scaling, the slide center will be at:
  // (slideVisualCenterX * cameraScale, slideVisualCenterY * cameraScale)
  // We want this to be at (viewportWidth/2, viewportHeight/2)
  // So we translate by:
  const viewportX = viewportWidth / 2 - slideVisualCenterX * cameraScale;
  const viewportY = viewportHeight / 2 - slideVisualCenterY * cameraScale;

  return (
    <div className={`w-screen h-screen overflow-hidden ${defaultBackground} ${className}`}>
      {/* Animated viewport/camera */}
      <motion.div
        className="w-full h-full"
        animate={{
          x: viewportX,
          y: viewportY,
          scale: cameraScale,
        }}
        transition={{
          duration: 0.8,
          ease: [0.32, 0.72, 0, 1],
        }}
        style={{
          transformOrigin: '0 0',
        }}
      >
        {/* Render all slides in their spatial positions */}
        {slideLayouts.map((layout) => (
          <div
            key={layout.index}
            className="absolute"
            style={{
              left: layout.x,
              top: layout.y,
              width: viewportWidth * layout.scale,
              height: viewportHeight * layout.scale,
              transformOrigin: 'top left',
            }}
          >
            {layout.element}
          </div>
        ))}
      </motion.div>

      {showProgress && (
        <ProgressIndicator
          current={currentSlide}
          total={totalSlides}
          position={progressPosition}
        />
      )}
    </div>
  );
}
