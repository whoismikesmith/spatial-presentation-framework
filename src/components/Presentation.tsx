import { ReactElement, useState, Children, useCallback, isValidElement, ReactNode, useMemo } from 'react';
import { motion } from 'framer-motion';
import { PresentationProps, SlideProps } from '../types';
import { useKeyboardNavigation } from '../hooks/useKeyboardNavigation';
import { ProgressIndicator } from './ProgressIndicator';

interface SlideNode {
  index: number;
  element: ReactNode;
  props: Partial<SlideProps>;
  children: SlideNode[];
  parent: SlideNode | null;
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

  // Build slide tree structure
  const slideTree = useMemo((): { root: SlideNode[]; flat: SlideNode[] } => {
    const flatNodes: SlideNode[] = [];
    const rootNodes: SlideNode[] = [];

    // Create all nodes first
    for (let i = 0; i < slides.length; i++) {
      const node: SlideNode = {
        index: i,
        element: slides[i],
        props: getSlideProps(slides[i]),
        children: [],
        parent: null,
      };
      flatNodes.push(node);
    }

    // Build tree structure based on transitions
    for (let i = 0; i < flatNodes.length; i++) {
      const node = flatNodes[i];
      const transition = node.props.transition || 'slide-right';

      if (i === 0) {
        // First slide is always a root
        rootNodes.push(node);
      } else {
        const prevNode = flatNodes[i - 1];

        if (transition === 'zoom-in') {
          // This slide is a child of the previous slide
          node.parent = prevNode;
          prevNode.children.push(node);
        } else {
          // This slide is a sibling - needs a new root or share parent
          // Find the appropriate parent level
          let targetParent = prevNode.parent;
          node.parent = targetParent;

          if (targetParent) {
            targetParent.children.push(node);
          } else {
            rootNodes.push(node);
          }
        }
      }
    }

    return { root: rootNodes, flat: flatNodes };
  }, [slides]);

  // Get path from root to current slide (for camera transform)
  const getPathToSlide = useCallback((index: number): SlideNode[] => {
    const path: SlideNode[] = [];
    let node: SlideNode | null = slideTree.flat[index];

    while (node) {
      path.unshift(node);
      node = node.parent;
    }

    return path;
  }, [slideTree]);

  // Recursive rendering of slide tree
  const renderSlideNode = (node: SlideNode, depth: number = 0): ReactElement => {
    const hasZoomChildren = node.children.length > 0;

    return (
      <div
        key={node.index}
        className="relative w-full h-full"
        data-slide-index={node.index}
      >
        {/* Render this slide's content */}
        {node.element}

        {/* Render zoom children */}
        {hasZoomChildren && node.children.map(child => {
          const zoomFrom = child.props.zoomFrom;
          if (!zoomFrom) return null;

          return (
            <div
              key={child.index}
              className="absolute"
              style={{
                left: `${zoomFrom.x}%`,
                top: `${zoomFrom.y}%`,
                transform: 'translate(-50%, -50%)',
                width: '100%',
                height: '100%',
                scale: `${zoomFrom.scale || 0.1}`,
                transformOrigin: 'center center',
              }}
            >
              {renderSlideNode(child, depth + 1)}
            </div>
          );
        })}
      </div>
    );
  };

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

  // Calculate camera transform for current slide
  const path = getPathToSlide(currentSlide);

  // Calculate cumulative transform to reach current slide
  let cameraX = 0;
  let cameraY = 0;
  let cameraScale = 1;

  const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 1920;
  const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 1080;

  // For each node in the path (except the current), apply its transform
  for (let i = 1; i < path.length; i++) {
    const node = path[i];
    const zoomFrom = node.props.zoomFrom;

    if (zoomFrom) {
      // Convert percentage to viewport coordinates
      const offsetX = ((zoomFrom.x - 50) / 100) * viewportWidth;
      const offsetY = ((zoomFrom.y - 50) / 100) * viewportHeight;
      const scale = zoomFrom.scale || 0.1;

      // Apply transform
      // We need to zoom into this position
      cameraX = cameraX - offsetX;
      cameraY = cameraY - offsetY;
      cameraScale = cameraScale / scale;
    }
  }

  // Handle sibling slides (non-zoom transitions)
  const currentNode = path[path.length - 1];
  const prevNode = currentSlide > 0 ? slideTree.flat[currentSlide - 1] : null;

  if (prevNode && prevNode.parent === currentNode.parent) {
    // Siblings - calculate slide offset
    const transition = currentNode.props.transition || 'slide-right';

    // Count how many slides at this level we've moved through
    const parent = currentNode.parent;
    const siblings = parent ? parent.children : slideTree.root;
    const currentIndexInSiblings = siblings.findIndex(n => n.index === currentSlide);
    const prevIndexInSiblings = siblings.findIndex(n => n.index === currentSlide - 1);

    if (prevIndexInSiblings >= 0 && currentIndexInSiblings > prevIndexInSiblings) {
      switch (transition) {
        case 'slide-right':
          cameraX -= viewportWidth * (currentIndexInSiblings - prevIndexInSiblings);
          break;
        case 'slide-left':
          cameraX += viewportWidth * (currentIndexInSiblings - prevIndexInSiblings);
          break;
        case 'slide-down':
          cameraY -= viewportHeight * (currentIndexInSiblings - prevIndexInSiblings);
          break;
        case 'slide-up':
          cameraY += viewportHeight * (currentIndexInSiblings - prevIndexInSiblings);
          break;
      }
    }
  }

  // Render root slides side by side
  const renderRootSlides = () => {
    return slideTree.root.map((node, idx) => {
      const transition = node.props.transition || 'slide-right';
      let xOffset = 0;
      let yOffset = 0;

      // Position based on transition type
      if (idx > 0) {
        switch (transition) {
          case 'slide-right':
            xOffset = viewportWidth * idx;
            break;
          case 'slide-left':
            xOffset = -viewportWidth * idx;
            break;
          case 'slide-down':
            yOffset = viewportHeight * idx;
            break;
          case 'slide-up':
            yOffset = -viewportHeight * idx;
            break;
        }
      }

      return (
        <div
          key={node.index}
          className="absolute"
          style={{
            left: xOffset,
            top: yOffset,
            width: viewportWidth,
            height: viewportHeight,
          }}
        >
          {renderSlideNode(node)}
        </div>
      );
    });
  };

  return (
    <div className={`w-screen h-screen overflow-hidden ${defaultBackground} ${className}`}>
      <motion.div
        className="w-full h-full"
        animate={{
          x: cameraX,
          y: cameraY,
          scale: cameraScale,
        }}
        transition={{
          duration: 0.8,
          ease: [0.32, 0.72, 0, 1],
        }}
        style={{
          transformOrigin: 'center center',
        }}
      >
        {renderRootSlides()}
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
