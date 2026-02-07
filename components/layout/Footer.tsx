export default function Footer() {
  return (
    <footer className='bg-slate-900 text-slate-400 py-16 border-t border-slate-800'>
      <div className='max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12'>
        <div>
          <div className='text-white font-bold mb-4 uppercase tracking-tighter'>
            Apex Nomad
          </div>
          <p className='text-sm leading-relaxed max-w-xs'>
            High-performance outerwear that adapts to your world in real-time.
            Powered by Cloudinary AI.
          </p>
        </div>

        <div className='flex flex-col space-y-3 text-xs font-bold uppercase tracking-widest'>
          <span className='text-white mb-2'>Explore</span>
          <a href='#' className='hover:text-white transition'>
            Technology
          </a>
          <a href='#' className='hover:text-white transition'>
            Sustainability
          </a>
          <a href='#' className='hover:text-white transition'>
            Stores
          </a>
        </div>

        <div className='text-sm'>
          <span className='text-white font-bold mb-2 uppercase block tracking-widest'>
            Stay Updated
          </span>
          <div className='mt-4 flex'>
            <input
              type='email'
              placeholder='Enter Email'
              className='bg-slate-800 border-none p-3 w-full text-white text-xs focus:ring-1 focus:ring-white outline-none'
            />
            <button className='bg-white text-black px-6 font-bold hover:bg-slate-200 transition'>
              →
            </button>
          </div>
        </div>
      </div>
      <div className='max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-slate-800 text-[10px] uppercase tracking-widest flex justify-between'>
        <span>© 2026 Apex Nomad Store</span>
        <span className='text-slate-600'>London // Nairobi // Tokyo</span>
      </div>
    </footer>
  );
}
