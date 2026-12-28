import { Mail, Phone, ArrowUpRight } from 'lucide-react';
import { company } from '@/data/company';
import { EnquiryForm } from '@/components/forms/enquiry-form';
import { Breadcrumb, Eyebrow } from '@/components/shared';
import { pageMetadata } from '@/lib/metadata';
export const metadata=pageMetadata('Contact us','Start a conversation with Texta about your next hire or your next career opportunity.','/contact');
export default function Contact(){return <section className="section container contact-layout"><div className="contact-copy"><Breadcrumb items={[{name:'Contact',path:'/contact'}]}/><Eyebrow>GREAT CONNECTIONS START HERE</Eyebrow><h1>Let’s<br/><em>talk.</em></h1><p className="lead">Your next hire. Your next chapter.<br/>We’d like to hear about it.</p><div className="contact-details"><a href={`mailto:${company.email}`}><Mail/><span><small>WRITE TO US</small>{company.email}</span><ArrowUpRight size={18}/></a><a href={`tel:${company.telephone}`}><Phone/><span><small>GIVE US A CALL</small>{company.phone}</span><ArrowUpRight size={18}/></a><a href={company.linkedin} target="_blank" rel="noreferrer"><span className="linkedin-mark">in</span><span><small>STAY CONNECTED</small>Texta on LinkedIn</span><ArrowUpRight size={18}/></a></div><p className="contact-aside">A conversation today.<br/><em>A possibility tomorrow.</em></p></div><EnquiryForm/></section>}
