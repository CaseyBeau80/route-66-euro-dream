
import React from 'react';
import { createPortal } from 'react-dom';
import { DriveInData } from './hooks/useDriveInsData';
import { useDriveInCardPosition } from './hooks/useDriveInCardPosition';
import DriveInTheaterHoverCard from './DriveInTheaterHoverCard';

interface DriveInHoverCardPortalProps {
  driveIn: DriveInData;
  isVisible: boolean;
  position: { x: number; y: number };
  onWebsiteClick: (website: string) => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  onClose?: () => void;
  cardId?: string;
}

const DriveInHoverCardPortal: React.FC<DriveInHoverCardPortalProps> = ({
  driveIn,
  isVisible,
  position,
  onWebsiteClick,
  onMouseEnter,
  onMouseLeave,
  onClose,
  cardId
}) => {
  const cardPosition = useDriveInCardPosition({
    isVisible,
    position,
    cardWidth: 350,
    cardHeight: 300
  });

  if (!isVisible) return null;

  const cardContent = (
    <div
      className="fixed inset-x-3 top-[76px] bottom-[max(1rem,env(safe-area-inset-bottom))] flex items-center justify-center pointer-events-none touch-manipulation md:right-auto md:bottom-auto md:left-[var(--map-card-left)] md:top-[var(--map-card-top)] md:block md:pointer-events-auto"
      style={{
        '--map-card-left': `${cardPosition.left}px`,
        '--map-card-top': `${cardPosition.top}px`,
        zIndex: 45000
      } as React.CSSProperties}
      data-card-id={cardId}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <DriveInTheaterHoverCard
        driveIn={driveIn}
        onWebsiteClick={onWebsiteClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onClose={onClose}
      />
    </div>
  );

  return createPortal(cardContent, document.body);
};

export default DriveInHoverCardPortal;
