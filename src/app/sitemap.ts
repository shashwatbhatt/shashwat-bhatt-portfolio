import type { MetadataRoute } from 'next';
import { projectStories } from '@/data/content';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://shashwatbhatt.in/',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://shashwatbhatt.in/projects',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://shashwatbhatt.in/projects/rise-relay',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    ...projectStories.map((project) => ({
      url: `https://shashwatbhatt.in/projects/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.65,
    })),
  ];
}
