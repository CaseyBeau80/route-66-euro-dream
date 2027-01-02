
import React from 'react';
import { createPortal } from 'react-dom';
import DestinationHoverCard from './DestinationHoverCard';
import type { Route66Waypoint } from '../../types/supabaseTypes';

interface DestinationHoverPortalProps {
  destination: Route66Waypoint;
  position: { x: number; y: number };
  isVisible: boolean;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

const DestinationHoverPortal: React.FC<DestinationHoverPortalProps> = ({
  destination,
  position,
  isVisible,
  onMouseEnter,
  onMouseLeave
}) => {
  if (!isVisible) {
    console.log(`🚫 Hover card not visible for ${destination.name}`);
    return null;
  }

  console.log(`🏛️ SHOWING hover card for ${destination.name} at position:`, position);

  const portalRoot = document.getElementById('map-portal-root') || document.body;

  // Updated card dimensions to account for expanded tiles
  const cardWidth = 320;
  const cardHeight = 500; // Increased height to accommodate expanded weather content
  const margin = 20;

  // Better positioning to ensure card is always visible within viewport
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  
  let adjustedX = position.x;
  let adjustedY = position.y;

  // Horizontal positioning - prefer to show to the right of marker
  if (position.x + cardWidth + margin > viewportWidth) {
    // Position to the left of the marker
    adjustedX = position.x - cardWidth - margin;
  } else {
    // Position to the right of the marker
    adjustedX = position.x + margin;
  }

  // Vertical positioning - prefer to show above marker to avoid cut-off
  if (position.y + cardHeight + margin > viewportHeight) {
    // Position above the marker
    adjustedY = position.y - cardHeight - margin;
    // If it would go off the top, position it at the top with some margin
    if (adjustedY < margin) {
      adjustedY = margin;
    }
  } else {
    // Position below the marker
    adjustedY = position.y + margin;
  }

  // Ensure card doesn't go off-screen with extra safety margins
  adjustedX = Math.max(margin, Math.min(adjustedX, viewportWidth - cardWidth - margin));
  adjustedY = Math.max(80, Math.min(adjustedY, viewportHeight - 96));

  console.log(`📍 Adjusted position for ${destination.name}:`, {
    original: position,
    adjusted: { x: adjustedX, y: adjustedY },
    viewport: { width: viewportWidth, height: viewportHeight },
    cardSize: { width: cardWidth, height: cardHeight }
  });

  return createPortal(
    <div
      className="fixed inset-x-3 top-[76px] bottom-[max(1rem,env(safe-area-inset-bottom))] flex items-center justify-center pointer-events-none touch-manipulation md:right-auto md:bottom-auto md:left-[var(--map-card-left)] md:top-[var(--map-card-top)] md:block md:pointer-events-auto transition-all duration-200"
      style={{
        '--map-card-left': `${adjustedX}px`,
        '--map-card-top': `${adjustedY}px`,
        zIndex: 100000,
        opacity: isVisible ? 1 : 0,
        transform: 'translateZ(0)',
        willChange: 'opacity, transform'
      } as React.CSSProperties}
      onMouseEnter={() => {
        console.log(`🏛️ Mouse entered hover card for ${destination.name}`);
        onMouseEnter?.();
      }}
      onMouseLeave={() => {
        console.log(`🏛️ Mouse left hover card for ${destination.name}`);
        onMouseLeave?.();
      }}
    >
      <DestinationHoverCard destination={destination} />
    </div>,
    portalRoot
  );
};

export default DestinationHoverPortal;
