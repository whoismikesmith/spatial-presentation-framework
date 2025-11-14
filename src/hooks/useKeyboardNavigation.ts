import { useEffect } from 'react';

interface UseKeyboardNavigationProps {
  onNext: () => void;
  onPrevious: () => void;
  onToggleOverview: () => void;
  onToggleWorldView: () => void;
  enabled?: boolean;
}

export function useKeyboardNavigation({
  onNext,
  onPrevious,
  onToggleOverview,
  onToggleWorldView,
  enabled = true,
}: UseKeyboardNavigationProps): void {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      // Prevent default behavior for presentation controls
      const presentationKeys = [' ', 'ArrowLeft', 'ArrowRight', 'Escape', 'w', 'W'];
      if (presentationKeys.includes(event.key)) {
        event.preventDefault();
      }

      switch (event.key) {
        case ' ': // Space
        case 'ArrowRight': // Right arrow
          onNext();
          break;
        case 'ArrowLeft': // Left arrow
          onPrevious();
          break;
        case 'Escape': // Escape
          onToggleOverview();
          break;
        case 'w':
        case 'W': // W key for world view
          onToggleWorldView();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onNext, onPrevious, onToggleOverview, onToggleWorldView, enabled]);
}
