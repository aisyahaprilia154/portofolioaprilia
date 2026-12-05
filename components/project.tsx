
import { SkeletonImage } from "./skeleton-image";
import type { Project } from "../content/portfolio";

export function ProjectArt({ project }: { project: Project }) {
  if (project.image) {
    return <div className={project.kind === "learning" ? "project-art learning-photo" : "project-art"}><SkeletonImage src={project.image} alt={project.imageAlt ?? project.title} loading="lazy" /></div>;
  }

  return (
    <div className={`project-art project-cover art-${project.art}`} aria-hidden="true">
      <span>{project.title}</span>
    </div>
  );
}

export function ProjectLinks({ project }: { project: Project }) {
  if (!project.demo && !project.repository && !project.documentation) return null;
  return (
    <div className="project-links">
      {project.demo && <a className="text-link" href={project.demo}>Live demo</a>}
      {project.repository && <a className="text-link" href={project.repository}>Repository</a>}
      {project.documentation && <a className="text-link" href={project.documentation.url}>{project.documentation.label}</a>}
    </div>
  );
}
