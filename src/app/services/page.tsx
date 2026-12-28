import { ServicesSection, ProcessSection } from '@/components/sections';
import { PageHero, FinalCTA } from '@/components/shared';
import { pageMetadata } from '@/lib/metadata';
export const metadata=pageMetadata('Recruitment services','Explore permanent hiring, contract staffing, specialist recruitment, bulk recruitment and leadership hiring.','/services');
export default function Services(){return <><PageHero label="Our services" title="Your next hire." accent="Your next advantage." description="A focused search for a specialist. A flexible team for a project. A long-term addition to your business. Start with what you need."/><ServicesSection full/><ProcessSection/><FinalCTA/></>}
