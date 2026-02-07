// proxy.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

interface NextRequestWithGeo extends NextRequest {
    geo?: { city?: string };
}

export default async function proxy(request: NextRequestWithGeo) {
    const response = NextResponse.next();
    const { searchParams } = new URL(request.url);
    const city = searchParams.get('city') || request.geo?.city || 'London';

    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${process.env.OPENWEATHER_API_KEY}`;

    try {
        const weatherRes = await fetch(weatherUrl);
        const data = await weatherRes.json();

        const condition = data.weather?.[0]?.main || 'Clear';
        // Extracting stats
        const temp = Math.round(data.main?.temp || 0);
        const wind = Math.round(data.wind?.speed || 0);

        response.headers.set('x-weather-condition', condition);
        response.headers.set('x-weather-temp', temp.toString());
        response.headers.set('x-weather-wind', wind.toString());
        response.headers.set('x-current-city', city);
    } catch {
        response.headers.set('x-weather-condition', 'Clear');
    }

    return response;
}