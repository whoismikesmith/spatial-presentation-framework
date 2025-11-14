import { ReactElement, useState, Children, useCallback, isValidElement, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PresentationProps, SlideProps } from '../types';
import { useKeyboardNavigation } from '../hooks/useKeyboardNavigation';
import { ProgressIndicator } from './ProgressIndicator';

/**
 * Main presentation wrapper component
 *
 * @example
 * ```tsx
 * <Presentation showProgress>
 *   <Slide transition="slide-right">
 *     <h1>Slide 1</h1>
 *   </Slide>
 *   <Slide transition="zoom-in" zoomFrom={{ x: 80, y: 20 }}>
 *     <h1>Slide 2</h1>
 *   </Slide>
 * </Presentation>
 * ```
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
  const [direction, setDirection] = useState<1 | -1>(1); // 1 for forward, -1 for backward

  const totalSlides = slides.length;

  const goToSlide = useCallback((index: number) => {
    if (index < 0 || index >= totalSlides) return;
    const newDirection = index > currentSlide ? 1 : -1;
    setDirection(newDirection);
    setCurrentSlide(index);
    onSlideChange?.(index, totalSlides);
  }, [currentSlide, totalSlides, onSlideChange]);

  const nextSlide = useCallback(() => {
    if (isOverviewMode) {
      setIsOverviewMode(false);
    } else if (currentSlide < totalSlides - 1) {
      setDirection(1);
      setCurrentSlide(currentSlide + 1);
      onSlideChange?.(currentSlide + 1, totalSlides);
    }
  }, [currentSlide, totalSlides, isOverviewMode, onSlideChange]);

  const previousSlide = useCallback(() => {
    if (isOverviewMode) {
      setIsOverviewMode(false);
    } else if (currentSlide > 0) {
      setDirection(-1);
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

  // Helper to safely get slide props
  const getSlideProps = (element: ReactNode): Partial<SlideProps> => {
    if (isValidElement<SlideProps>(element)) {
      return element.props;
    }
    return {};
  };

  // Get transition info from current slide
  const currentSlideProps = getSlideProps(slides[currentSlide]);
  const transition = currentSlideProps.transition || 'slide-right';
  const zoomFrom = currentSlideProps.zoomFrom;

  // Get zoomTo from previous slide (for zoom-out transitions)
  const previousSlideProps = currentSlide > 0 ? getSlideProps(slides[currentSlide - 1]) : {};
  const previousZoomTo = previousSlideProps.zoomTo;

  // Calculate animation variants based on transition type
  const getVariants = () => {
    const width = window.innerWidth;
    const height = window.innerHeight;

    switch (transition) {
      case 'slide-left':
        return {
          enter: { x: direction === 1 ? -width : width, opacity: 0 },
          center: { x: 0, opacity: 1 },
          exit: { x: direction === 1 ? width : -width, opacity: 0 },
        };
      case 'slide-right':
        return {
          enter: { x: direction === 1 ? width : -width, opacity: 0 },
          center: { x: 0, opacity: 1 },
          exit: { x: direction === 1 ? -width : width, opacity: 0 },
        };
      case 'slide-up':
        return {
          enter: { y: direction === 1 ? -height : height, opacity: 0 },
          center: { y: 0, opacity: 1 },
          exit: { y: direction === 1 ? height : -height, opacity: 0 },
        };
      case 'slide-down':
        return {
          enter: { y: direction === 1 ? height : -height, opacity: 0 },
          center: { y: 0, opacity: 1 },
          exit: { y: direction === 1 ? -height : height, opacity: 0 },
        };
      case 'zoom-in': {
        const zoomPos = direction === 1 ? zoomFrom : previousZoomTo;
        if (!zoomPos) {
          // Fallback to center zoom
          return {
            enter: { scale: direction === 1 ? 0.1 : 2, opacity: 0 },
            center: { scale: 1, opacity: 1 },
            exit: { scale: direction === 1 ? 2 : 0.1, opacity: 0 },
          };
        }
        const scale = zoomPos.scale || 0.1;
        const offsetX = (zoomPos.x - 50) * (width / 100);
        const offsetY = (zoomPos.y - 50) * (height / 100);

        return {
          enter: direction === 1
            ? { scale, x: offsetX, y: offsetY, opacity: 0 }
            : { scale: 1 / scale, x: -offsetX / scale, y: -offsetY / scale, opacity: 0 },
          center: { scale: 1, x: 0, y: 0, opacity: 1 },
          exit: direction === 1
            ? { scale: 1 / scale, x: -offsetX / scale, y: -offsetY / scale, opacity: 0 }
            : { scale, x: offsetX, y: offsetY, opacity: 0 },
        };
      }
      case 'zoom-out': {
        const zoomPos = direction === 1 ? zoomFrom : previousZoomTo;
        if (!zoomPos) {
          return {
            enter: { scale: direction === 1 ? 10 : 0.5, opacity: 0 },
            center: { scale: 1, opacity: 1 },
            exit: { scale: direction === 1 ? 0.5 : 10, opacity: 0 },
          };
        }
        const scale = zoomPos.scale || 10;
        const offsetX = (zoomPos.x - 50) * (width / 100);
        const offsetY = (zoomPos.y - 50) * (height / 100);

        return {
          enter: direction === 1
            ? { scale, x: -offsetX * (scale - 1), y: -offsetY * (scale - 1), opacity: 0 }
            : { scale: 1 / scale, x: offsetX, y: offsetY, opacity: 0 },
          center: { scale: 1, x: 0, y: 0, opacity: 1 },
          exit: direction === 1
            ? { scale: 1 / scale, x: offsetX, y: offsetY, opacity: 0 }
            : { scale, x: -offsetX * (scale - 1), y: -offsetY * (scale - 1), opacity: 0 },
        };
      }
      default:
        return {
          enter: { x: width, opacity: 0 },
          center: { x: 0, opacity: 1 },
          exit: { x: -width, opacity: 0 },
        };
    }
  };

  const variants = getVariants();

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

  return (
    <div className={`w-screen h-screen overflow-hidden ${defaultBackground} ${className}`}>
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            duration: 0.8,
            ease: [0.32, 0.72, 0, 1], // Custom easing for smooth feel
          }}
          className="absolute inset-0"
        >
          {slides[currentSlide]}
        </motion.div>
      </AnimatePresence>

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
