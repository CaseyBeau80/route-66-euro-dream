
import React from 'react';
import { createPortal } from 'react-dom';
import { AttractionHoverProps } from './types';
import { useCardPosition } from '../HiddenGems/hooks/useCardPosition';
import AttractionHoverCard from './AttractionHoverCard';

interface EnhancedAttractionHoverProps extends AttractionHoverProps {
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

const AttractionHoverPortal: React.FC<EnhancedAttractionHoverProps> = ({
  attraction,
  isVisible,
  position,
  onWebsiteClick,
  onMouseEnter,
  onMouseLeave
}) => {
  const cardPosition = useCardPosition({
    isVisible,
    position,
    cardWidth: 320,
    cardHeight: 280
  });

  if (!isVisible) return null;

  const cardContent = (
    <div
      className="fixed inset-x-3 top-[76px] bottom-[max(1rem,env(safe-area-inset-bottom))] flex items-center justify-center pointer-events-none touch-manipulation md:right-auto md:bottom-auto md:left-[var(--map-card-left)] md:top-[var(--map-card-top)] md:block md:pointer-events-auto"
      style={{
        '--map-card-left': `${cardPosition.left}px`,
        '--map-card-top': `${cardPosition.top}px`,
        zIndex: 40000
      } as React.CSSProperties}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <AttractionHoverCard
        attraction={attraction}
        onWebsiteClick={onWebsiteClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      />
    </div>
  );

  return createPortal(cardContent, document.body);
};

export default AttractionHoverPortal;
