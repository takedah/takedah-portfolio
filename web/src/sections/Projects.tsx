import { ExternalLink, GitFork } from 'lucide-react'
import { Section } from '../components/Section'
import { projects } from '../data/profile'

export function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="公開リポジトリ">
      <ul className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.name}>
            <a
              href={project.url}
              className="group flex h-full min-h-11 min-w-11 flex-col rounded-16 border border-line bg-surface-card p-6 shadow-card transition-[border-color,box-shadow] duration-150 ease-hover hover:border-primary hover:shadow-card-hover focus-visible:transition-none active:border-primary-hover active:shadow-card active:duration-100 active:ease-press"
            >
              <span className="flex items-center justify-between gap-2">
                <span className="text-std-20B-150 transition-colors duration-150 ease-hover group-hover:text-primary group-active:text-primary-hover group-active:duration-100 group-active:ease-press">
                  {project.name}
                </span>
                <ExternalLink aria-hidden className="size-5 shrink-0 text-fg-muted" />
              </span>
              <span className="mt-2 flex-1 text-fg-muted">{project.description}</span>
              <span className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line-subtle pt-4 text-std-16N-170 text-fg-muted">
                <span className="text-fg">{project.language}</span>
                {project.forkOf && (
                  <span className="inline-flex items-center gap-1">
                    <GitFork aria-hidden className="size-4" />
                    Fork of {project.forkOf}
                  </span>
                )}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
