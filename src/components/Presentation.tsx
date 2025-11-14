import { ReactElement, useState, Children, useCallback, isValidElement, ReactNode, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { PresentationProps, SlideProps } from '../types';
import { useKeyboardNavigation } from '../hooks/useKeyboardNavigation';
import { useURLNavigation } from '../hooks/useURLNavigation';
import { ProgressIndicator } from './ProgressIndicator';
import { FragmentContext } from '../context/FragmentContext';
import { SlideIndexContext } from '../context/SlideIndexContext';

interface SlideNode {
  index: number;
  element: ReactNode;
  props: Partial<SlideProps>;
  children: SlideNode[];
  parent: SlideNode | null;
  worldX?: number;
  worldY?: number;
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
  const [currentFragment, setCurrentFragment] = useState(-1);
  const [isOverviewMode, setIsOverviewMode] = useState(false);
  const [isWorldView, setIsWorldView] = useState(false);

  const totalSlides = slides.length;

  // Get viewport dimensions (needed for positioning calculations)
  const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 1920;
  const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 1080;

  // Helper to count fragments in a slide
  const countFragments = useCallback((slideElement: ReactNode): number => {
    let count = 0;

    const traverse = (node: ReactNode): void => {
      if (isValidElement(node)) {
        // Check if this is a Fragment component by checking the type
        if (node.type && typeof node.type === 'function' && node.type.name === 'Fragment') {
          count++;
        }
        // Recursively check children
        if (node.props && node.props.children) {
          Children.forEach(node.props.children, traverse);
        }
      }
    };

    if (isValidElement(slideElement) && slideElement.props && slideElement.props.children) {
      Children.forEach(slideElement.props.children, traverse);
    }

    return count;
  }, []);

  const totalFragmentsInCurrentSlide = useMemo(() => {
    return countFragments(slides[currentSlide]);
  }, [currentSlide, slides, countFragments]);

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
    let nextGridX = 0; // Track grid position for root slides
    let nextGridY = 0;

    for (let i = 0; i < flatNodes.length; i++) {
      const node = flatNodes[i];
      const transition = node.props.transition || 'slide-right';

      if (i === 0) {
        // First slide is always a root at origin
        rootNodes.push(node);
        node.worldX = 0;
        node.worldY = 0;
        nextGridX = viewportWidth;
        nextGridY = 0;
      } else {
        const prevNode = flatNodes[i - 1];

        if (transition === 'zoom-in') {
          // This slide is a child of the previous slide (not a root)
          node.parent = prevNode;
          prevNode.children.push(node);
        } else if (transition === 'zoom-out') {
          // This slide contains the previous slide as a child
          // Current slide becomes a root at the same position
          node.parent = null;
          rootNodes.push(node);

          // Inherit world position from previous slide (we're zooming out from it)
          node.worldX = prevNode.worldX ?? nextGridX;
          node.worldY = prevNode.worldY ?? nextGridY;

          // Update grid position for next slide
          nextGridX = (node.worldX ?? 0) + viewportWidth;
          nextGridY = node.worldY ?? 0;

          // Previous slide becomes a child of this slide
          prevNode.parent = node;
          node.children.push(prevNode);

          // Remove prevNode from roots if it was there
          const prevRootIndex = rootNodes.indexOf(prevNode);
          if (prevRootIndex >= 0) {
            rootNodes.splice(prevRootIndex, 1);
          }
        } else {
          // Non-zoom transition: new root slide at grid position
          node.parent = null;
          rootNodes.push(node);

          // Position at current grid location
          node.worldX = nextGridX;
          node.worldY = nextGridY;

          // Update grid position based on transition direction
          switch (transition) {
            case 'slide-right':
            case 'slide-left':
              nextGridX += viewportWidth;
              // Y stays the same
              break;
            case 'slide-down':
            case 'slide-up':
              nextGridY += viewportHeight;
              // X stays the same
              break;
            default:
              nextGridX += viewportWidth;
          }
        }
      }
    }

    return { root: rootNodes, flat: flatNodes };
  }, [slides, viewportWidth, viewportHeight]);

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
        {/* Render this slide's content with slide index context */}
        <SlideIndexContext.Provider value={node.index}>
          {node.element}
        </SlideIndexContext.Provider>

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
    setCurrentFragment(-1);
    onSlideChange?.(index, totalSlides);
  }, [totalSlides, onSlideChange]);

  const nextSlide = useCallback(() => {
    if (isOverviewMode) {
      setIsOverviewMode(false);
    } else if (currentFragment < totalFragmentsInCurrentSlide - 1) {
      // Advance to next fragment
      setCurrentFragment(currentFragment + 1);
    } else if (currentSlide < totalSlides - 1) {
      // Advance to next slide and reset fragments
      setCurrentSlide(currentSlide + 1);
      setCurrentFragment(-1);
      onSlideChange?.(currentSlide + 1, totalSlides);
    }
  }, [currentSlide, currentFragment, totalSlides, totalFragmentsInCurrentSlide, isOverviewMode, onSlideChange]);

  const previousSlide = useCallback(() => {
    if (isOverviewMode) {
      setIsOverviewMode(false);
    } else if (currentFragment > -1) {
      // Go back to previous fragment
      setCurrentFragment(currentFragment - 1);
    } else if (currentSlide > 0) {
      // Go to previous slide
      const prevSlideIndex = currentSlide - 1;
      setCurrentSlide(prevSlideIndex);
      // Set to last fragment of previous slide
      const prevSlideFragments = countFragments(slides[prevSlideIndex]);
      setCurrentFragment(prevSlideFragments - 1);
      onSlideChange?.(prevSlideIndex, totalSlides);
    }
  }, [currentSlide, currentFragment, isOverviewMode, onSlideChange, totalSlides, slides, countFragments]);

  const toggleOverview = useCallback(() => {
    setIsOverviewMode(!isOverviewMode);
    setIsWorldView(false);
  }, [isOverviewMode]);

  const toggleWorldView = useCallback(() => {
    setIsWorldView(!isWorldView);
    setIsOverviewMode(false);
  }, [isWorldView]);

  // Handle navigation from URL (browser back/forward or direct URL access)
  const handleURLNavigation = useCallback((slideIndex: number, fragmentIndex: number) => {
    setCurrentSlide(slideIndex);
    setCurrentFragment(fragmentIndex);
    onSlideChange?.(slideIndex, totalSlides);
  }, [totalSlides, onSlideChange]);

  useKeyboardNavigation({
    onNext: nextSlide,
    onPrevious: previousSlide,
    onToggleOverview: toggleOverview,
    onToggleWorldView: toggleWorldView,
  });

  useURLNavigation({
    currentSlide,
    currentFragment,
    totalSlides,
    onNavigate: handleURLNavigation,
  });

  // Calculate bounding box of all slides in world space
  const worldBounds = useMemo(() => {
    let minX = 0, maxX = 0, minY = 0, maxY = 0;

    slideTree.root.forEach(node => {
      const x = node.worldX ?? 0;
      const y = node.worldY ?? 0;
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x + viewportWidth);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y + viewportHeight);
    });

    return { minX, maxX, minY, maxY };
  }, [slideTree.root, viewportWidth, viewportHeight]);

  if (isWorldView) {
    // Calculate zoom to show all slides
    const worldWidth = worldBounds.maxX - worldBounds.minX;
    const worldHeight = worldBounds.maxY - worldBounds.minY;
    const padding = 100;

    const scaleX = (viewportWidth - padding * 2) / worldWidth;
    const scaleY = (viewportHeight - padding * 2) / worldHeight;
    const worldScale = Math.min(scaleX, scaleY, 1); // Don't zoom in beyond 1x

    // Center the world in viewport
    const worldCenterX = (worldBounds.minX + worldBounds.maxX) / 2;
    const worldCenterY = (worldBounds.minY + worldBounds.maxY) / 2;

    const cameraX = (viewportWidth / 2) - worldCenterX * worldScale;
    const cameraY = (viewportHeight / 2) - worldCenterY * worldScale;

    return (
      <FragmentContext.Provider value={{
        currentFragment,
        totalFragments: totalFragmentsInCurrentSlide,
        currentSlideIndex: currentSlide,
      }}>
        <div className={`w-screen h-screen overflow-hidden ${defaultBackground} ${className}`}>
          <motion.div
            className="w-full h-full"
            initial={false}
            animate={{
              x: cameraX,
              y: cameraY,
              scale: worldScale,
            }}
            transition={{
              duration: 0.8,
              ease: [0.32, 0.72, 0, 1],
            }}
            style={{
              transformOrigin: '0 0',
            }}
          >
            {slideTree.root.map((node) => {
              const xOffset = node.worldX ?? 0;
              const yOffset = node.worldY ?? 0;

              return (
                <div
                  key={node.index}
                  className="absolute cursor-pointer"
                  style={{
                    left: xOffset,
                    top: yOffset,
                    width: viewportWidth,
                    height: viewportHeight,
                  }}
                  onClick={() => {
                    goToSlide(node.index);
                    setIsWorldView(false);
                  }}
                >
                  {/* Highlight current slide */}
                  {node.index === currentSlide && (
                    <div className="absolute inset-0 border-4 border-blue-500 pointer-events-none z-10" />
                  )}
                  <SlideIndexContext.Provider value={node.index}>
                    {node.element}
                  </SlideIndexContext.Provider>
                  {/* Render zoom children */}
                  {node.children.length > 0 && node.children.map(child => {
                    let zoomFrom = child.props.zoomFrom;
                    let scale = zoomFrom?.scale || 0.1;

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
                        <SlideIndexContext.Provider value={child.index}>
                          {child.element}
                        </SlideIndexContext.Provider>
                      </div>
                    );
                  })}
                  {/* Slide number label */}
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded pointer-events-none z-10">
                    {node.index + 1}
                  </div>
                </div>
              );
            })}
          </motion.div>

          {/* Instructions */}
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-70 text-white px-6 py-3 rounded-lg text-sm">
            Press <kbd className="px-2 py-1 bg-white bg-opacity-20 rounded">W</kbd> to exit world view • Click any slide to jump to it
          </div>
        </div>
      </FragmentContext.Provider>
    );
  }

  if (isOverviewMode) {
    // Calculate grid columns based on number of slides to avoid scrolling
    const gridCols = totalSlides <= 6 ? 3 : totalSlides <= 12 ? 4 : totalSlides <= 20 ? 5 : 6;
    const gridRows = Math.ceil(totalSlides / gridCols);

    // Calculate scale to fit all slides without scrolling
    const padding = 64; // 32px on each side
    const gap = 16;
    const labelHeight = 40;

    const availableWidth = viewportWidth - (padding * 2);
    const availableHeight = viewportHeight - (padding * 2);

    // Each slide preview dimensions
    const previewWidth = (availableWidth - (gap * (gridCols - 1))) / gridCols;
    const previewHeight = (availableHeight - (gap * (gridRows - 1))) / gridRows - labelHeight;

    // Scale factor to fit viewport-sized slide into preview box
    const scaleX = previewWidth / viewportWidth;
    const scaleY = previewHeight / viewportHeight;
    const scale = Math.min(scaleX, scaleY);

    return (
      <div className={`w-screen h-screen overflow-hidden ${defaultBackground} ${className}`}>
        <div className="p-8 h-full flex items-center justify-center">
          <div
            className="grid gap-4"
            style={{
              gridTemplateColumns: `repeat(${gridCols}, ${previewWidth}px)`,
            }}
          >
            {slideTree.flat.map((node) => (
              <button
                key={node.index}
                onClick={() => {
                  goToSlide(node.index);
                  setIsOverviewMode(false);
                }}
                className={`
                  relative border-2 rounded-lg overflow-hidden
                  transition-all duration-200 hover:scale-105 hover:shadow-xl
                  ${node.index === currentSlide ? 'border-blue-500 ring-4 ring-blue-300' : 'border-gray-400'}
                `}
                style={{
                  width: previewWidth,
                  height: previewHeight + labelHeight,
                }}
              >
                {/* Container for scaled slide */}
                <div
                  className="relative overflow-hidden"
                  style={{
                    width: previewWidth,
                    height: previewHeight,
                  }}
                >
                  {/* Full-size slide scaled down */}
                  <div
                    className="absolute pointer-events-none"
                    style={{
                      width: viewportWidth,
                      height: viewportHeight,
                      transform: `scale(${scale})`,
                      transformOrigin: 'top left',
                    }}
                  >
                    <SlideIndexContext.Provider value={node.index}>
                      {node.element}
                    </SlideIndexContext.Provider>
                  </div>
                </div>

                {/* Slide number label */}
                <div
                  className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 text-white text-sm py-2 px-3 font-medium"
                  style={{ height: labelHeight }}
                >
                  {node.index + 1}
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

  // Calculate absolute world position and scale of current slide
  const rootNode = path[0];

  // Root node position in world space (top-left corner)
  let worldX = rootNode.worldX ?? 0;
  let worldY = rootNode.worldY ?? 0;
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

  // Render root slides at their world positions
  const renderRootSlides = () => {
    return slideTree.root.map((node) => {
      const xOffset = node.worldX ?? 0;
      const yOffset = node.worldY ?? 0;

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
    <FragmentContext.Provider value={{
      currentFragment,
      totalFragments: totalFragmentsInCurrentSlide,
      currentSlideIndex: currentSlide,
    }}>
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
    </FragmentContext.Provider>
  );
}
