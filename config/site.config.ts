/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'Katherine Cavendish Interiors',

  description: 'Kitchen, bedroom and home office design guides, worktop comparisons and fitted interiors advice.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://katherinecavendish.co.uk',

  contactEmail: 'info@katherinecavendish.co.uk',

  categories: [
    {
      id: 'category-1',
      name: 'Appliance Reviews',
      slug: 'appliance-reviews',
      description: 'Kitchen appliances reviewed for real family use',
    },
    {
      id: 'category-2',
      name: 'Best Home Picks',
      slug: 'best-home-picks',
      description: 'Interiors and fittings we would choose again',
    },
    {
      id: 'category-3',
      name: 'Design Guides',
      slug: 'design-guides',
      description: 'Interior decisions made with your head and heart',
    },
    {
      id: 'category-4',
      name: 'Lighting Guides',
      slug: 'lighting-guides',
      description: 'Lighting plans that actually work',
    },
    {
      id: 'category-5',
      name: 'Renovation Guides',
      slug: 'renovation-guides',
      description: 'Renovation maths: costs, order of works, trades',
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
