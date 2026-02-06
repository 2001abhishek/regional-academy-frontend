import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: 'https://regionalacademy.co.in',
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 1,
        },
        {
            url: 'https://regionalacademy.co.in/home',
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: 'https://regionalacademy.co.in/about',
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: 'https://regionalacademy.co.in/courses/engineering',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        // Add other main pages here
    ]
}
