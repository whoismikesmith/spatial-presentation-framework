import { ReactNode } from 'react';

export type TransitionType = 'slide-left' | 'slide-right' | 'slide-up' | 'slide-down' | 'zoom-in' | 'zoom-out';

export interface ZoomPosition {
  x: number; // 0-100 percentage from left
  y: number; // 0-100 percentage from top
  scale?: number; // Optional initial scale (default: 0.1 for zoom-in, 10 for zoom-out)
}

export interface SlideProps {
  children: ReactNode;
  transition?: TransitionType;
  zoomFrom?: ZoomPosition; // For zoom-in: where on previous slide this slide appears
  zoomTo?: ZoomPosition; // For zoom-out: where on this slide the next slide appears
  background?: string; // Background color/gradient
  className?: string;
}

export interface PresentationProps {
  children: ReactNode;
  defaultBackground?: string;
  showProgress?: boolean;
  progressPosition?: 'top' | 'bottom';
  onSlideChange?: (currentSlide: number, totalSlides: number) => void;
  className?: string;
}

export interface SlideTransition {
  type: TransitionType;
  zoomFrom?: ZoomPosition;
  zoomTo?: ZoomPosition;
}
