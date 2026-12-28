import { Hero } from '@/components/hero';
import { AboutSection, AudienceSection, ExpertiseStrip, FAQSection, ProcessSection, ServicesSection, WhySection } from '@/components/sections';
import { ExpertiseExplorer } from '@/components/expertise-explorer';
import { IndustryExplorer } from '@/components/industry-explorer';
import { FinalCTA } from '@/components/shared';
import { pageMetadata } from '@/lib/metadata';
const homeMeta=pageMetadata('Texta Consultancy Services','The right talent. The right fit. Recruitment across Oracle, SAP, emerging technologies and business functions.','/');
export const metadata={...homeMeta,title:{absolute:'Texta Consultancy Services'},openGraph:{...homeMeta.openGraph,title:'Texta Consultancy Services'}};
export default function Home(){return <><Hero/><ExpertiseStrip/><AboutSection/><ServicesSection/><ExpertiseExplorer/><IndustryExplorer/><ProcessSection/><WhySection/><AudienceSection/><FAQSection/><FinalCTA/></>}
