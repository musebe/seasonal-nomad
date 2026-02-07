'use client';

import { CldImage } from 'next-cloudinary';

interface HeroMediaProps {
  imagePublicId?: string;
  productName: string;
  condition: string;
  aiPrompt: string;
}

export default function HeroMedia({
  imagePublicId,
  productName,
  condition,
  aiPrompt,
}: HeroMediaProps) {
  return (
    <div className='relative flex items-center justify-center h-full bg-white p-6 lg:p-12 overflow-hidden'>
      {imagePublicId ? (
        /* We constrain the height and width here to keep the jacket from feeling "too big" */
        <div className='relative w-full max-w-md max-h-150 aspect-3/4 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.14)] overflow-hidden group'>
          <CldImage
            src={imagePublicId}
            fill
            sizes='(max-width: 768px) 100vw, 50vw'
            alt={productName}
            className='object-cover transition-transform duration-700 group-hover:scale-105'
            // Generative AI background replacement
            replaceBackground={aiPrompt}
            priority
          />
        </div>
      ) : (
        <div className='flex h-64 w-64 items-center justify-center border-2 border-dashed border-slate-200 text-slate-400'>
          Media Offline
        </div>
      )}

      {/* Floating Status Badge */}
      <div className='absolute top-10 left-10 z-10 bg-white/90 backdrop-blur-md px-4 py-1.5 border border-slate-100 rounded-full text-[9px] font-bold uppercase tracking-[0.2em] shadow-sm'>
        {condition} Optimized
      </div>
    </div>
  );
}
