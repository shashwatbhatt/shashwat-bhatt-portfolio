import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { projectStories, projects } from '@/data/content';

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projectStories.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectStories.find((item) => item.slug === slug);
  if (!project) return {};

  return {
    title: `${project.name} — Shashwat Bhatt`,
    description: project.intro,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectStoryPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projectStories.find((item) => item.slug === slug);
  if (!project) notFound();
  const projectCard = projects.find((item) => item.slug === project.slug);

  return <main id="top">
    <header className="topbar"><a className="brand" href="/">SB<span>.</span></a><nav><a href="/#about">About</a><a href="/projects" aria-current="page">Projects</a><a href="/#experience">Experience</a><a href="/#contact">Contact</a></nav><a className="nav-cta" href="/#contact">Let’s talk <ArrowUpRight size={15}/></a></header>
    <article className="case-page wrap">
      <a className="text-link back-link" href="/projects"><ArrowLeft size={15}/> All projects</a>
      <div className={projectCard?.image ? 'case-hero case-hero-with-artwork' : 'case-hero'}>
        <div className="case-heading">
          <div className="section-label">{project.category} · {project.company}</div>
          <h1>{project.name}<span className="accent">.</span></h1>
          <p className="case-deck">{project.intro}</p>
          <p className="case-intro"><strong>Role:</strong> {project.role}</p>
        </div>
        {projectCard?.image && <figure className="case-artwork"><Image src={projectCard.image} alt={`${project.name} project visual`} width={1600} height={1000} priority /></figure>}
      </div>
      {'overview' in project && project.overview && <section className="case-story">
        <div><div className="section-label">THE PRODUCT</div><h2>The product and my role.</h2></div>
        <div><p>{project.overview}</p></div>
      </section>}
      <section className="case-story">
        <div><div className="section-label">THE OPPORTUNITY</div><h2>Start with the customer problem.</h2></div>
        <div><p>{project.challenge}</p></div>
      </section>
      <section className="case-story case-story-alt">
        <div><div className="section-label">THE PRODUCT WORK</div><h2>Turn the problem into a product.</h2></div>
        <div><ul>{project.work.map((item) => <li key={item}>{item}</li>)}</ul></div>
      </section>
      <section className="case-story">
        <div><div className="section-label">OUTCOMES</div><h2>What changed.</h2></div>
        <div><ul>{project.outcomes.map((item) => <li key={item}>{item}</li>)}</ul>{'source' in project && project.source && <a className="text-link case-source" href={project.source.url} target="_blank" rel="noreferrer">{project.source.label} <ArrowUpRight size={15}/></a>}</div>
      </section>
      <section className="case-end"><p>Have a thoughtful product problem?</p><a className="text-link" href="/#contact">Get in touch <ArrowUpRight size={15}/></a><a className="text-link" href="/projects">Browse more projects <ArrowUpRight size={15}/></a></section>
    </article>
    <footer className="footer wrap"><a className="brand" href="/">SB<span>.</span></a><span>© {new Date().getFullYear()} Shashwat Bhatt</span><a href="#top">Back to top ↑</a></footer>
  </main>;
}
