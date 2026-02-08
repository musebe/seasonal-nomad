
# Seasonal Nomad: The Context-Aware Storefront

A high-performance, personalized e-commerce storefront built with **Next.js 16**, **Contentful**, and **Cloudinary**. This project demonstrates the "Global-Local" engine, which automatically adapts product visuals based on the user's real-time weather and location.

## Features

- **Contextual Personalization**: Uses Next.js 16 `proxy.ts` to detect user location and fetch real-time weather data.
- **Generative AI Backgrounds**: Leverages Cloudinary's `replaceBackground` to swap studio backgrounds for environment-matching scenes (e.g., Rainy London, Sunny Nairobi).
- **Structured Content**: Managed via Contentful, bridging AI prompts with weather states.
- **Performance Optimized**: Built with Turbopack, React Server Components, and shadcn/ui Skeletons.
- **Modular Architecture**: Clean separation between the "Brain" (Server Components) and the "Creative Engine" (Client Components).

## 🛠️ Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/blog/next-16)
- **CMS**: [Contentful](https://www.contentful.com/)
- **Media Management**: [Cloudinary](https://cloudinary.com/blog/contentful-integration-update)
- **Styling**: Tailwind CSS v4 & [shadcn/ui](https://ui.shadcn.com/)
- **API**: OpenWeatherMap

## 🏁 Getting Started

1. **Clone the repo:**
   ```bash
   git clone [https://github.com/musebe/seasonal-nomad](https://github.com/musebe/seasonal-nomad)

```

2. **Install dependencies:**
```bash
npm install

```


3. **Configure Environment Variables:**
Create a `.env.local` file with your credentials:
```env
CONTENTFUL_SPACE_ID=...
CONTENTFUL_ACCESS_TOKEN=...
OPENWEATHER_API_KEY=...
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=...

```


4. **Run the development server:**
```bash
npm run dev

```



## 📖 Architecture Note

This project utilizes the [Cloudinary Contentful Integration](https://cloudinary.com/blog/contentful-integration-update) to allow marketers to manage high-fidelity media directly within the CMS workflow.

