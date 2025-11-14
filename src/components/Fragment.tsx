import { ReactElement, ReactNode, useContext } from 'react';
import { motion } from 'framer-motion';
import { FragmentContext } from '../context/FragmentContext';
import { SlideIndexContext } from '../context/SlideIndexContext';

interface FragmentProps {
  children: ReactNode;
  index: number; // Fragment index within the slide (required)
  animation?: 'fade' | 'slide-up' | 'slide-down' | 'scale';
}

/**
 * Fragment component for incremental reveals within a slide
 *
 * @example
 * ```tsx
 * <Slide>
 *   <h1>My List</h1>
 *   <Fragment index={0}><p>First item</p></Fragment>
 *   <Fragment index={1}><p>Second item</p></Fragment>
 *   <Fragment index={2}><p>Third item</p></Fragment>
 * </Slide>
 * ```
 */
export function Fragment({
  children,
  index,
  animation = 'fade',
}: FragmentProps): ReactElement {
  const { currentFragment, currentSlideIndex } = useContext(FragmentContext);
  const slideIndex = useContext(SlideIndexContext);

  // Only show if we're on the current slide and fragment index is <= currentFragment
  const isOnCurrentSlide = slideIndex === currentSlideIndex;
  const isVisible = isOnCurrentSlide && currentFragment >= index;

  const variants = {
    fade: {
      hidden: { opacity: 0 },
      visible: { opacity: 1 },
    },
    'slide-up': {
      hidden: { opacity: 0, y: 10 },
      visible: { opacity: 1, y: 0 },
    },
    'slide-down': {
      hidden: { opacity: 0, y: -10 },
      visible: { opacity: 1, y: 0 },
    },
    scale: {
      hidden: { opacity: 0, scale: 0.95 },
      visible: { opacity: 1, scale: 1 },
    },
  };

  return (
    <motion.div
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      variants={variants[animation]}
      transition={{
        duration: 0.5,
        ease: [0.25, 0.1, 0.25, 1] // Custom cubic-bezier for smooth easing
      }}
      style={{
        // Prevent interaction when hidden but keep in layout to avoid shifts
        pointerEvents: isVisible ? 'auto' : 'none',
      }}
    >
      {children}
    </motion.div>
  );
}
