import type { MetadataRoute } from 'next';
import { siteUrl } from '@/data/company';
import { services } from '@/data/services';
export default function sitemap():MetadataRoute.Sitemap{return ['/','/about','/services','/contact','/hire-talent','/privacy-policy','/terms',...services.map(s=>'/services/'+s.slug)].map(path=>({url:new URL(path,siteUrl).toString(),changeFrequency:'monthly' as const,priority:path==='/'?1:.7}))}
