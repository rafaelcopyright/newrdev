import { Link } from 'react-router-dom';
import type { Project } from '@/data';
export function ProjectCard({
  project,
  heading: Heading = 'h3',
}: {
  project: Project;
  heading?: 'h2' | 'h3';
}) {
  return (
    <article className="rounded-2xl border border-border overflow-hidden bg-bg-elev">
      <Link to={project.path} className="block hover:text-blue-bright">
        {project.image && (
          <img
            src={project.imageSmall}
            srcSet={project.imageSrcSet}
            sizes="(max-width: 767px) calc(100vw - 48px), 30vw"
            alt=""
            loading="lazy"
            width={project.imageWidth}
            height={project.imageHeight}
            className="aspect-video w-full object-cover"
          />
        )}
        <div className="p-6">
          <Heading className="font-display-md text-2xl mb-3">{project.title}</Heading>
          <p className="text-muted text-sm">{project.excerpt}</p>
        </div>
      </Link>
    </article>
  );
}
