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
        } else if (transition === 'zoom-out') {
          // This slide contains the previous slide as a child
          // Current slide becomes a root
          node.parent = null;
          rootNodes.push(node);

          // Previous slide becomes a child of this slide
          prevNode.parent = node;
          node.children.push(prevNode);

          // Remove prevNode from roots if it was there
          const prevRootIndex = rootNodes.indexOf(prevNode);
          if (prevRootIndex >= 0) {
            rootNodes.splice(prevRootIndex, 1);
          }
        } else {
          // Non-zoom transition: return to root level
          // This creates a new root-level slide
          node.parent = null;
          rootNodes.push(node);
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
          // For zoom-in, child has zoomFrom
          // For zoom-out, parent (node) has zoomFrom indicating where child appears
          let zoomFrom = child.props.zoomFrom;
          let scale = zoomFrom?.scale || 0.1;

          // If child comes BEFORE parent in sequence (zoom-out case)
          // use parent's zoomFrom to position the child
          if (child.index < node.index) {
            zoomFrom = node.props.zoomFrom;
            scale = zoomFrom?.scale || 0.1;
          }

          if (!zoomFrom) return null;

          return (
            <div
              key={child.index}
              className="absolute"
              style={{
                left: `${zoomFrom.x}%`,
                top: `${zoomFrom.y}%`,
                transform: `translate(-50%, -50%) scale(${scale})`,
                transformOrigin: 'center center',
                width: '100%',
                height: '100%',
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
          <div className="grid grid-cols-4 gap-4">
            {slides.map((slide, index) => (
              <button
                key={index}
                onClick={() => {
                  goToSlide(index);
                  setIsOverviewMode(false);
                }}
                className={`
                  relative aspect-video border-2 rounded-lg overflow-hidden bg-slate-800
                  transition-all duration-200 hover:scale-105 hover:shadow-xl
                  ${index === currentSlide ? 'border-blue-500 ring-4 ring-blue-300' : 'border-gray-300'}
                `}
              >
                {/* Render slide to fit the preview box */}
                <div className="absolute inset-0 w-full h-full pointer-events-none">
                  {slide}
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 text-white text-sm py-2 px-3 font-medium z-10">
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

  const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 1920;
  const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 1080;

  // Calculate absolute world position and scale of current slide
  const rootNode = path[0];
  const rootIndex = slideTree.root.findIndex(n => n.index === rootNode.index);

  // Root node position in world space (top-left corner)
  let worldX = viewportWidth * rootIndex;
  let worldY = 0;
  let worldScale = 1;

  // Walk down the path applying zoom offsets
  for (let i = 1; i < path.length; i++) {
    const node = path[i];
    const prevNode = path[i - 1];

    // Determine if this is a zoom-in or zoom-out relationship
    const isZoomOut = node.index < prevNode.index;

    // For zoom-out, the PARENT (prevNode) specifies where the child (node) appears
    // For zoom-in, the CHILD (node) specifies where it appears
    const zoomFrom = isZoomOut ? prevNode.props.zoomFrom : node.props.zoomFrom;

    if (zoomFrom) {
      const scale = zoomFrom.scale || 0.1;

      // zoomFrom specifies where the CENTER of the child appears within the parent
      // Calculate where the center of the child is in world space
      const childCenterX = worldX + (zoomFrom.x / 100) * viewportWidth * worldScale;
      const childCenterY = worldY + (zoomFrom.y / 100) * viewportHeight * worldScale;

      // Now calculate the top-left corner of the child (worldX/worldY should be top-left)
      const childScale = worldScale * scale;
      worldX = childCenterX - (viewportWidth * childScale) / 2;
      worldY = childCenterY - (viewportHeight * childScale) / 2;
      worldScale = childScale;
    }
  }

  // Calculate the CENTER of the current slide in world space
  const slideCenterX = worldX + (viewportWidth * worldScale) / 2;
  const slideCenterY = worldY + (viewportHeight * worldScale) / 2;

  // Camera needs to center on this point with scale 1/worldScale
  const cameraScale = 1 / worldScale;

  // To center the slide: after scaling, the slide center should be at viewport center
  const cameraX = (viewportWidth / 2) - slideCenterX * cameraScale;
  const cameraY = (viewportHeight / 2) - slideCenterY * cameraScale;

  // Render root slides side by side
  const renderRootSlides = () => {
    return slideTree.root.map((node, idx) => {
      // Simply position root slides horizontally for now
      const xOffset = viewportWidth * idx;
      const yOffset = 0;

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
          transformOrigin: '0 0',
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
