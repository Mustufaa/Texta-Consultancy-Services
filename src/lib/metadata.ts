import type { Metadata } from 'next';
import { siteUrl } from '@/data/company';
export function pageMetadata(title:string, description:string, path:string):Metadata { return {title,description,alternates:{canonical:path},openGraph:{title:`${title} | Texta Consultancy Services`,description,url:path,siteName:'Texta Consultancy Services',type:'website',images:[{url:'/assets/asset-4.webp',width:1672,height:941}]},twitter:{card:'summary_large_image',title,description,images:['/assets/asset-4.webp']}}; }
export const absoluteUrl=(path:string)=>new URL(path,siteUrl).toString();
