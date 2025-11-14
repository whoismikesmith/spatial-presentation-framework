import { ReactElement } from 'react';

interface ProgressIndicatorProps {
  current: number;
  total: number;
  position?: 'top' | 'bottom';
}

export function ProgressIndicator({
  current,
  total,
  position = 'bottom',
}: ProgressIndicatorProps): ReactElement {
  const progress = ((current + 1) / total) * 100;
  const positionClass = position === 'top' ? 'top-0' : 'bottom-0';

  return (
    <div
      className={`fixed ${positionClass} left-0 right-0 z-50 pointer-events-none`}
    >
      {/* Progress bar */}
      <div className="w-full h-1 bg-gray-200 bg-opacity-30">
        <div
          className="h-full bg-blue-500 transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Slide counter */}
      <div className="absolute right-4 -top-8 text-sm text-gray-600 font-mono">
        {current + 1} / {total}
      </div>
    </div>
  );
}
