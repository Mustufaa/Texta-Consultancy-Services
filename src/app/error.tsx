'use client';
export default function ErrorPage({reset}:{reset:()=>void}){return <section className="section container empty-page"><h1>A small interruption.</h1><p>This page couldn’t load. Please try again.</p><button className="button navy" onClick={reset}>Try again</button><a className="text-link" href="/contact">Contact the team</a></section>}
