import { Button } from '@/components/ui/button';

interface HeroContentProps {
  name: string;
  condition: string;
}

export default function HeroContent({ name, condition }: HeroContentProps) {
  return (
    <div className='flex flex-col justify-center p-8 md:p-16 lg:p-24 space-y-8'>
      <div className='space-y-4'>
        <h2 className='text-blue-600 font-bold uppercase tracking-[0.3em] text-[10px]'>
          Atmospheric Adaptation
        </h2>
        <h1 className='text-5xl md:text-7xl font-bold tracking-tighter leading-none'>
          {name}
        </h1>
        <p className='text-slate-500 text-lg max-w-md leading-relaxed'>
          Real-time generative backgrounds responding to{' '}
          {condition.toLowerCase()}y conditions in your location.
        </p>
      </div>
      <Button
        size='lg'
        className='rounded-none h-14 px-10 text-xs uppercase font-bold tracking-widest'
      >
        Acquire Gear — $450
      </Button>
    </div>
  );
}
