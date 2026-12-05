import { readFileSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Camera, CodeXml, Download, Mic, Users, BookOpen } from "lucide-react";
import { credentials, portfolio } from "../content/portfolio";
import { AboutReveal, RoleStack } from "./role-stack";

const icons = { tech: CodeXml, community: Users, stage: Mic, fashion: Camera, teaching: BookOpen };

function localResume(url?: string) {
  if (!url?.startsWith("/") || !url.toLowerCase().endsWith(".pdf")) return;
  const root = path.resolve("public");
  const file = path.resolve(root, "." + url);
  if (!file.startsWith(root + path.sep)) return;
  try {
    if (readFileSync(file).subarray(0, 5).toString() === "%PDF-") return url;
  } catch {
    // A missing optional CV should not break the profile.
  }
}

export function About() {
  const { name, portrait, bio, facts, focus, roles, social } = portfolio;
  const resume = localResume(portfolio.resume);
  const history = credentials.filter(group => group.entries.length).map(({id,title}) => ({id,title}));
  if (portfolio.creative.length) history.push({id:"creative-work", title:"Creative work"});
  return (
    <section id="tentang" className="about-section" aria-labelledby="about-heading">
      <div className="about-inner">
        <AboutReveal>
          <p className="about-label">About me</p>
          <h2 id="about-heading">A little more <em>about me.</em></h2>
          <div className="about-profile">
            <div className="about-avatar">
              <Image src={portrait} width={190} height={165} alt="" />
            </div>
            <div className="about-copy">
              <h3>{name}</h3>
              {!!facts.length && <dl>{facts.map(fact =>
                <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
              )}</dl>}
              <div className="about-bio">{bio.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
              <div className="about-actions">
                {social.map(link => <a key={link.url} href={link.url}>{link.label}<ArrowUpRight size={16} aria-hidden="true"/></a>)}
                {resume && <a href={resume} download>Download CV<Download size={16} aria-hidden="true"/></a>}
                {!!history.length && <details>
                  <summary>Background <ChevronDown size={16} aria-hidden="true"/></summary>
                  <nav aria-label="Aprilia's background">{history.map(item =>
                    <a key={item.id} href={"#" + item.id}>{item.title}</a>
                  )}</nav>
                </details>}
              </div>
            </div>
          </div>
        </AboutReveal>
        <AboutReveal>
          <div className="about-bottom">
            {!!focus.length && <div>
              <h3 className="about-label">My focus</h3>
              <ul className="focus-list">{focus.map(item => {
                const Icon = icons[item.id];
                return <li key={item.id}><Link href={item.url}>
                  <Icon size={18} aria-hidden="true"/>
                  <span><strong>{item.label}</strong>{item.detail}</span>
                </Link></li>;
              })}</ul>
            </div>}
            <RoleStack roles={roles}/>
          </div>
        </AboutReveal>
      </div>
    </section>
  );
}
