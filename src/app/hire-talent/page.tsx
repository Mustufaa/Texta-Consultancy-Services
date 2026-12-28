import { EnquiryForm } from '@/components/forms/enquiry-form';
import { Breadcrumb, Eyebrow } from '@/components/shared';
import { company } from '@/data/company';
import { pageMetadata } from '@/lib/metadata';
export const metadata=pageMetadata('Hire talent','Share your hiring requirements with Texta. Find relevant technology specialists, business professionals and leadership talent.','/hire-talent');
export default function HireTalent(){return <section className="section container contact-layout"><div className="contact-copy"><Breadcrumb items={[{name:'Hire talent',path:'/hire-talent'}]}/><Eyebrow>FOR EMPLOYERS</Eyebrow><h1>A stronger team<br/>starts with<br/><em>a conversation.</em></h1><p className="lead">Tell us what you’re building and who you need to help make it happen.</p><div className="hiring-notes"><h3>A useful brief includes</h3><ol><li>The work the person will own</li><li>Essential skills and relevant experience</li><li>Location, work mode and timeline</li><li>The hiring model that works for you</li></ol></div><p>Prefer to talk directly?<br/><a className="text-link" href={`mailto:${company.email}`}>{company.email}</a></p></div><EnquiryForm fixed/></section>}
