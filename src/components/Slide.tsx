import { ReactElement } from 'react';
import { SlideProps } from '../types';

/**
 * Individual slide component
 *
 * @example
 * ```tsx
 * <Slide transition="slide-right">
 *   <h1>My Slide</h1>
 * </Slide>
 * ```
 *
 * @example With zoom transition
 * ```tsx
 * <Slide
 *   transition="zoom-in"
 *   zoomFrom={{ x: 80, y: 20, scale: 0.05 }}
 * >
 *   <h1>Zoomed Slide</h1>
 * </Slide>
 * ```
 */
export function Slide({
  children,
  transition = 'slide-right',
  zoomFrom,
  zoomTo,
  background = 'bg-white',
  className = '',
}: SlideProps): ReactElement {
  return (
    <div
      className={`w-full h-full flex items-center justify-center ${background} ${className}`}
      data-transition={transition}
      data-zoom-from={zoomFrom ? JSON.stringify(zoomFrom) : undefined}
      data-zoom-to={zoomTo ? JSON.stringify(zoomTo) : undefined}
    >
      {children}
    </div>
  );
}
