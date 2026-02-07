import ContextSwitcher from "./ContextSwitcher";

export default function Navbar() {
  return (
    <nav className='sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-slate-200'>
      <div className='max-w-7xl mx-auto px-6 h-16 flex items-center justify-between'>
        {/* Logo */}
        <div className='text-xl font-bold tracking-tighter uppercase'>
          Apex Nomad
        </div>

        {/* Navigation Links */}
        <div className='hidden md:flex space-x-8 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600'>
          <a href='#' className='hover:text-black transition'>
            Store
          </a>
          <a href='#' className='hover:text-black transition'>
            Collections
          </a>
          <a href='#' className='hover:text-black transition'>
            Innovation
          </a>
        </div>
        <ContextSwitcher />
        {/* CTA Button */}
        <button className='bg-black text-white px-5 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-slate-800 transition shadow-lg'>
          Cart (0)
        </button>
      </div>
    </nav>
  );
}
