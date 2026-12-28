import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { MotionSystem } from '@/components/motion-system';
import { company, siteUrl } from '@/data/company';
import './globals.css';
const manrope=localFont({src:'../../public/assets/asset-0.woff2',variable:'--font-heading',display:'swap'});
const lora=localFont({src:'../../public/assets/asset-1.woff2',variable:'--font-accent',display:'swap',style:'italic'});
const inter=localFont({src:[{path:'../../public/assets/inter-latin.woff2',weight:'400',style:'normal'},{path:'../../public/assets/inter-latin-500.woff2',weight:'500',style:'normal'},{path:'../../public/assets/inter-latin-600.woff2',weight:'600',style:'normal'}],variable:'--font-body',display:'swap'});
export const metadata:Metadata={metadataBase:new URL(siteUrl),title:{default:'Texta Consultancy Services — Redefining Recruitment',template:'%s | Texta Consultancy Services'},description:'Connecting ambitious businesses with talent across Oracle, SAP, emerging technologies and business functions.',icons:{icon:'/assets/asset-2.webp'},robots:{index:!siteUrl.includes('localhost'),follow:true}};
export const viewport:Viewport={width:'device-width',initialScale:1,viewportFit:'cover',themeColor:'#012262'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className={`${manrope.variable} ${lora.variable} ${inter.variable}`}><body id="top"><a className="skip-link" href="#main-content">Skip to content</a><Navigation/><main id="main-content">{children}</main><Footer/><MotionSystem/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'Organization',name:company.name,slogan:company.tagline,url:siteUrl,logo:new URL('/assets/asset-2.webp',siteUrl).toString(),sameAs:[company.linkedin]}).replace(/</g,'\\u003c')}}/></body></html>}
