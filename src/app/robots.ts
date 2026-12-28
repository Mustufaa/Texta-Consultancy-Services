import type { MetadataRoute } from 'next';
import { siteUrl } from '@/data/company';
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:'*',allow:siteUrl.includes('localhost')?undefined:'/',disallow:siteUrl.includes('localhost')?'/':'/api/'},sitemap:new URL('/sitemap.xml',siteUrl).toString()}}
