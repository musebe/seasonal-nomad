import { Skeleton } from '@/components/ui/skeleton';

export default function HeroSkeleton() {
  return (
    <div className='flex items-center justify-center h-full w-full bg-slate-50 p-12'>
      <Skeleton className='w-full max-w-md aspect-3/4 bg-slate-200' />
    </div>
  );
}
