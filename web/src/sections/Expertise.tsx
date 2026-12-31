import { Section } from '../components/Section'
import { expertise } from '../data/profile'

export function Expertise() {
  return (
    <Section id="expertise" eyebrow="Expertise" title="専門分野">
      <ul className="grid gap-4 md:grid-cols-2">
        {expertise.map(({ icon: Icon, title, description, featured }) =>
          featured ? (
            <li
              key={title}
              className="flex flex-col gap-4 rounded-16 border border-line-subtle bg-primary-subtle p-8 md:col-span-2 md:flex-row md:items-start md:gap-6"
            >
              <Icon aria-hidden className="size-10 shrink-0 text-primary" />
              <div className="min-w-0">
                <h3 className="text-std-28B-150">{title}</h3>
                <p className="mt-2 max-w-2xl text-fg-muted">{description}</p>
              </div>
            </li>
          ) : (
            <li key={title} className="rounded-16 border border-line-subtle bg-surface-raised p-6">
              <Icon aria-hidden className="size-6 text-primary" />
              <h3 className="mt-4 text-std-20B-150">{title}</h3>
              <p className="mt-2 text-fg-muted">{description}</p>
            </li>
          ),
        )}
      </ul>
    </Section>
  )
}
