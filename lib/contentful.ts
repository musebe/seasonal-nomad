import { createClient } from 'contentful';

export const client = createClient({
    space: process.env.CONTENTFUL_SPACE_ID!,
    accessToken: process.env.CONTENTFUL_ACCESS_TOKEN!,
});

// Fetches your product by the slug we created
export async function getProduct(slug: string) {
    const response = await client.getEntries({
        content_type: 'product',
        'fields.slug': slug,
    });
    return response.items[0];
}

// Fetches the AI Prompt based on the condition (Rain, Clear, etc.)
export async function getWeatherPrompt(condition: string) {
    const response = await client.getEntries({
        content_type: 'weatherState',
        'fields.condition': condition,
    });
    return response.items[0];
}