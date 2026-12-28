'use client';
import * as Accordion from '@radix-ui/react-accordion';
import { Plus } from 'lucide-react';
import { faqs } from '@/data/content';
export function FAQ({items=faqs}:{items?:string[][]}){return <Accordion.Root type="single" collapsible className="faq">{items.map(([question,answer],i)=><Accordion.Item value={`faq-${i}`} key={question} className="faq-item"><Accordion.Header><Accordion.Trigger>{question}<Plus size={20}/></Accordion.Trigger></Accordion.Header><Accordion.Content><div>{answer}</div></Accordion.Content></Accordion.Item>)}</Accordion.Root>}
