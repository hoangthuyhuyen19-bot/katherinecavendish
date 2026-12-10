/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'Katherine Cavendish Interiors',

  description: 'Kitchen, bedroom and home office design guides, worktop comparisons and fitted interiors advice.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://katherinecavendish.co.uk',

  contactEmail: 'contact@example.com',

  categories: [
    {
      id: 'category-1',
      name: 'Appliance & Fitting Reviews',
      slug: 'appliance-reviews',
      description: 'Appliance & Fitting Reviews articles and buying advice',
    },
    {
      id: 'category-2',
      name: 'Interior Design Guides',
      slug: 'design-guides',
      description: 'Interior Design Guides articles and buying advice',
    },
    {
      id: 'category-3',
      name: 'Room Inspiration',
      slug: 'room-inspiration',
      description: 'Room Inspiration articles and buying advice',
    },
    {
      id: 'category-4',
      name: 'Lighting Design Guides',
      slug: 'lighting-guides',
      description: 'Lighting Design Guides articles and buying advice',
    },
    {
      id: 'category-5',
      name: 'Renovation Guides',
      slug: 'renovation-guides',
      description: 'Renovation Guides articles and buying advice',
    },
  ],
};


/** 分类 slug → 展示名（文章卡片/标签等处避免直接显示 slug） */
export function categoryName(slug: string): string {
  const matched = siteConfig.categories.find(
    (c) => c.slug.toLowerCase() === String(slug).toLowerCase()
  );
  return matched ? matched.name : String(slug);
}
