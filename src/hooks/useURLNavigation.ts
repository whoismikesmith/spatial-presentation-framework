import { useEffect, useCallback } from 'react';

interface URLNavigationOptions {
  currentSlide: number;
  currentFragment: number;
  totalSlides: number;
  onNavigate: (slide: number, fragment: number) => void;
}

/**
 * Custom hook to synchronize presentation state with URL hash
 * Supports formats: #/slideIndex or #/slideIndex/fragmentIndex
 */
export function useURLNavigation({
  currentSlide,
  currentFragment,
  totalSlides,
  onNavigate,
}: URLNavigationOptions) {
  // Update URL when slide or fragment changes
  useEffect(() => {
    const newHash = currentFragment >= 0
      ? `#/${currentSlide}/${currentFragment}`
      : `#/${currentSlide}`;

    if (window.location.hash !== newHash) {
      window.history.replaceState(null, '', newHash);
    }
  }, [currentSlide, currentFragment]);

  // Parse hash and navigate on hashchange (browser back/forward)
  const handleHashChange = useCallback(() => {
    const hash = window.location.hash;

    if (!hash || hash === '#' || hash === '#/') {
      onNavigate(0, -1);
      return;
    }

    // Parse #/slideIndex or #/slideIndex/fragmentIndex
    const match = hash.match(/^#\/(\d+)(?:\/(\d+))?$/);

    if (match) {
      const slideIndex = parseInt(match[1], 10);
      const fragmentIndex = match[2] !== undefined ? parseInt(match[2], 10) : -1;

      // Validate indices
      if (slideIndex >= 0 && slideIndex < totalSlides) {
        onNavigate(slideIndex, fragmentIndex);
      }
    }
  }, [totalSlides, onNavigate]);

  // Initialize from URL on mount and listen for changes
  useEffect(() => {
    // Read initial URL
    handleHashChange();

    // Listen for browser back/forward
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [handleHashChange]);
}
