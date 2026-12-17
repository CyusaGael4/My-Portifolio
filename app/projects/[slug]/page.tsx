import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteNav from "../../components/SiteNav";
import DeviceMockups from "../../components/DeviceMockups";
import { projects } from "../../data";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? {
    title: `${project.name} | Rudasingwa Cyusa Gael`,
    description: project.description,
    openGraph: {
      title: `${project.name} | Rudasingwa Cyusa Gael`,
      description: project.description,
      images: [{ url: "/R Favicon.png", width: 32, height: 32, alt: "Rudasingwa Cyusa Gael favicon" }],
    },
  } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return <>
    <SiteNav />
    <main>
      <div className="case-study-top">
        <Link className="back-link" href="/#projects"><ArrowLeft size={15} aria-hidden="true" /> Back to Projects</Link>
        <DeviceMockups project={project} />
      </div>
      <section className="detail-hero case-study-copy">
        <h1>{project.name}</h1>
        <p className="detail-intro">{project.description}</p>
        <div className="detail-meta"><span>{project.category}</span><a href={project.demo} target="_blank" rel="noreferrer">Visit live demo <ArrowUpRight size={13} aria-hidden="true" /></a></div>
      </section>
      <section className="detail-body">
        <div><span className="eyebrow">Overview</span><h2>What this project does.</h2></div>
        <div><p>{project.purpose}</p><p style={{ marginTop: 22 }}>{project.description}</p><h3 className="detail-subheading">Technology stack</h3><div className="detail-stack">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div><h3 className="detail-subheading">Features</h3><ul className="detail-features">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>
      </section>
    </main>
    <footer className="footer"><div className="footer-inner"><span>© {new Date().getFullYear()} Rudasingwa Cyusa Gael. All rights reserved.</span><span>Engineered in Kigali, Rwanda</span></div></footer>
  </>;
}
