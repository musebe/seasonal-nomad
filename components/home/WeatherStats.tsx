interface WeatherStatsProps {
  temp: string;
  wind: string;
  condition: string;
}

export default function WeatherStats({
  temp,
  wind,
  condition,
}: WeatherStatsProps) {
  return (
    <div className='flex items-center space-x-8 border-t border-slate-100 pt-8 mt-4'>
      <div className='flex flex-col'>
        <span className='text-[10px] font-bold uppercase tracking-widest text-slate-400'>
          Local Temp
        </span>
        <span className='text-2xl font-light tracking-tighter'>{temp}°C</span>
      </div>
      <div className='flex flex-col border-l border-slate-100 pl-8'>
        <span className='text-[10px] font-bold uppercase tracking-widest text-slate-400'>
          Wind Velocity
        </span>
        <span className='text-2xl font-light tracking-tighter'>
          {wind} km/h
        </span>
      </div>
      <div className='flex flex-col border-l border-slate-100 pl-8'>
        <span className='text-[10px] font-bold uppercase tracking-widest text-slate-400'>
          Forecast
        </span>
        <span className='text-2xl font-light tracking-tighter italic'>
          {condition}
        </span>
      </div>
    </div>
  );
}
