import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteNav from "../../components/SiteNav";
import { projects } from "../../data";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: `${project.name} | Rudasingwa Cyusa Gael`, description: project.description } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return <>
    <SiteNav />
    <main>
      <section className="detail-hero">
        <Link className="back-link" href="/#projects"><ArrowLeft size={15} aria-hidden="true" /> Back to Projects</Link>
        <span className="eyebrow">Case study / {project.category}</span>
        <h1>{project.name}</h1>
        <p className="detail-intro">{project.description}</p>
        <div className="detail-meta"><span>{project.category}</span><a href={project.demo} target="_blank" rel="noreferrer">Visit live demo <ArrowUpRight size={13} aria-hidden="true" /></a></div>
      </section>
      <div className="section detail-visual" style={{ paddingTop: 0 }}><Image className="detail-image" src={project.image} alt={`${project.name} interface screenshot`} width={1900} height={950} /></div>
      <section className="detail-body">
        <div><span className="eyebrow">Overview</span><h2>Built for a clear, useful journey.</h2></div>
        <div><p>{project.purpose}</p><p style={{ marginTop: 22 }}>{project.description}</p><h3 className="detail-subheading">Technology stack</h3><div className="detail-stack">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div><h3 className="detail-subheading">Features</h3><ul className="detail-features">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>
      </section>
    </main>
    <footer className="footer"><span>© {new Date().getFullYear()} Rudasingwa Cyusa Gael. All rights reserved.</span><span>Engineered in Kigali, Rwanda</span></footer>
  </>;
}
