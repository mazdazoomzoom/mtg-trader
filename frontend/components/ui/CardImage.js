'use client';

import { useState } from 'react';
import Image from 'next/image';
import CardPlaceholder from './CardPlaceholder';

export default function CardImage({ card }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [frontImageError, setFrontImageError] = useState(false);
  const [backImageError, setBackImageError] = useState(false);
  
  const frontImage = card.image_uris?.normal || card.image_uris?.large || card.image_uris?.small;
  const backImage = card.card_faces?.[1]?.image_uris?.normal || 
                   card.card_faces?.[1]?.image_uris?.large || 
                   card.card_faces?.[1]?.image_uris?.small;
  
  const hasBackSide = backImage && backImage !== frontImage;
  const showFrontPlaceholder = !frontImage || frontImageError;
  const showBackPlaceholder = hasBackSide && (!backImage || backImageError);

  const handleFlip = () => {
    if (hasBackSide) {
      setIsFlipped(!isFlipped);
    }
  };

  return (
    <div className="aspect-[5/7] relative perspective-1000">
      <div 
        className={`relative w-full h-full transition-transform duration-700 preserve-3d cursor-pointer ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
        onClick={handleFlip}
      >
        {/* Front Side */}
        <div className="absolute inset-0 backface-hidden">
          {showFrontPlaceholder ? (
            <CardPlaceholder cardName={card.name} />
          ) : (
            <Image
              src={frontImage}
              alt={card.name}
              fill
              className="object-cover rounded-lg"
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
              onError={() => setFrontImageError(true)}
            />
          )}
        </div>
        
        {/* Back Side */}
        {hasBackSide && (
          <div className="absolute inset-0 backface-hidden rotate-y-180">
            {showBackPlaceholder ? (
              <CardPlaceholder cardName={`${card.name} (back)`} />
            ) : (
              <Image
                src={backImage}
                alt={`${card.name} (back)`}
                fill
                className="object-cover rounded-lg"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
                onError={() => setBackImageError(true)}
              />
            )}
          </div>
        )}
      </div>
      
      {/* Flip Indicator */}
      {hasBackSide && (
        <div className="absolute top-2 right-2 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </div>
      )}
      
      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
}