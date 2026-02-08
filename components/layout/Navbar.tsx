// src/components/layout/Navbar.tsx
import { Suspense } from 'react';
import ContextSwitcher from './ContextSwitcher';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Navbar() {
  return (
    <nav className='sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md'>
      <div className='container mx-auto flex h-16 items-center justify-between px-4 md:px-8'>
        <Link href='/' className='text-xl font-bold tracking-tighter uppercase'>
          Apex Nomad
        </Link>

        <div className='flex items-center gap-6'>
          {/* THE FIX: Wrap the switcher in Suspense */}
          <Suspense
            fallback={
              <div className='w-35 h-8 bg-slate-100 animate-pulse' />
            }
          >
            <ContextSwitcher />
          </Suspense>

          <Button
            variant='default'
            size='sm'
            className='hidden sm:inline-flex rounded-none px-6 text-[10px] uppercase font-bold tracking-widest'
          >
            Cart (0)
          </Button>
        </div>
      </div>
    </nav>
  );
}
