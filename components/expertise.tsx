import { ArrowDownRight } from "lucide-react";
import type { SkillGroup } from "../content/portfolio";

export function Expertise({ groups }: { groups: SkillGroup[] }) {
  if (!groups.length) return null;
  return (
    <section id="kemampuan" className="section shell ruled expertise role-paths" aria-labelledby="skills-heading">
      <div className="skill-intro">
        <p className="about-label">Different roles. One Aprilia.</p>
        <h2 id="skills-heading">Find me <em>as your…</em></h2>
        <p className="expertise-intro-copy">Choose a role to explore the work and experiences behind it.</p>
        <p className="expertise-identity">Computer Engineering Undergraduate at Diponegoro University | Ex-Intern PT Pertamina Patra Niaga | Certificate of Competence in Software Engineering (APTI) | MC &amp; Moderator | Beauty &amp; Fashion | Tutor &amp; Teacher</p>
      </div>
      <div className="role-path-list">
        {groups.map((group,i)=><a className="role-path" href={group.link?.url} key={group.id}>
          <span className="skill-number" aria-hidden="true">{String(i+1).padStart(2,"0")}</span>
          <div><h3>{group.title}</h3><p>{group.description}</p><span className="role-path-cta">{group.link?.label}</span></div>
          <ArrowDownRight size={24} aria-hidden="true"/>
        </a>)}
      </div>
    </section>
  );
}
