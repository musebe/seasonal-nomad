'use client';

import * as React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const CITIES = [
  { name: 'Nairobi', value: 'nairobi' }, // Sunny/Clear
  { name: 'London', value: 'london' }, // Rain/Clouds
  { name: 'Reykjavík', value: 'reykjavik' }, // Snow/Ice
  { name: 'Tokyo', value: 'tokyo' }, // Misty/Clear
  { name: 'Dubai', value: 'dubai' }, // Sand/Dust/Heat
  { name: 'New York', value: 'new york' }, // Variable/Clouds
  { name: 'Mumbai', value: 'mumbai' }, // Haze/Rain
  { name: 'Sydney', value: 'sydney' }, // Sunny
  { name: 'Paris', value: 'paris' }, // Drizzle/Clouds
  { name: 'Seattle', value: 'seattle' }, // Heavy Rain
];

export default function ContextSwitcher() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentCity = searchParams.get('city') || 'nairobi';

  const handleCityChange = (value: string) => {
    // We update the URL, which triggers a server-side re-render in Next.js 16
    router.push(`/?city=${value}`);
  };

  return (
    <div className='flex items-center space-x-2'>
      <span className='text-[10px] font-bold uppercase tracking-widest text-slate-400'>
        Location:
      </span>
      <Select onValueChange={handleCityChange} defaultValue={currentCity}>
        <SelectTrigger className='w-35 h-8 text-[10px] uppercase font-bold border-none bg-slate-100 rounded-none focus:ring-0'>
          <SelectValue placeholder='Select City' />
        </SelectTrigger>
        <SelectContent className='rounded-none border-slate-200'>
          {CITIES.map((city) => (
            <SelectItem
              key={city.value}
              value={city.value}
              className='text-[10px] uppercase font-bold'
            >
              {city.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
