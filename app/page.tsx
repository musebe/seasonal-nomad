// app/page.tsx
import { Suspense } from 'react';
import { headers } from 'next/headers';
import { getProduct, getWeatherPrompt } from '@/lib/contentful';
import HeroMedia from '@/components/home/HeroMedia';
import HeroContent from '@/components/home/HeroContent';
import WeatherStats from '@/components/home/WeatherStats';
import HeroSkeleton from '@/components/home/HeroSkeleton';

interface CloudinaryAsset {
  public_id: string;
  secure_url: string;
  [key: string]: unknown;
}

export default async function Home() {
  const headerList = await headers();
  const currentCondition = headerList.get('x-weather-condition') || 'Clear';
  const currentCity = headerList.get('x-current-city') || 'London';
  const temp = headerList.get('x-weather-temp') || '--';
  const wind = headerList.get('x-weather-wind') || '--';

  const [product, weatherEntry] = await Promise.all([
    getProduct('apex-nomad-windbreaker'),
    getWeatherPrompt(currentCondition),
  ]);

  const mainImage = product.fields.mainImage as unknown as CloudinaryAsset[];
  const imagePublicId = mainImage?.[0]?.public_id;
  const aiPrompt =
    (weatherEntry?.fields.aiPrompt as string) || 'a high-tech showroom';

  return (
    <section className='max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 min-h-[calc(100vh-64px)] items-center gap-12 py-12'>
      {/* Media Side with Skeleton integration */}
      <div className='h-full min-h-125'>
        <Suspense fallback={<HeroSkeleton />}>
          <HeroMedia
            imagePublicId={imagePublicId}
            productName={product.fields.name as string}
            condition={currentCondition}
            aiPrompt={aiPrompt}
          />
        </Suspense>
      </div>

      {/* Content Side */}
      <div className='flex flex-col justify-center space-y-10'>
        <HeroContent
          name={product.fields.name as string}
          condition={currentCondition}
        />

        <WeatherStats temp={temp} wind={wind} condition={currentCondition} />

        <div className='pt-4 border-t border-slate-100'>
          <p className='text-[9px] uppercase tracking-[0.4em] text-slate-400 font-bold'>
            {`Satellite Sync: ${currentCity} // ${new Date().toLocaleTimeString()}`}
          </p>
        </div>
      </div>
    </section>
  );
}
