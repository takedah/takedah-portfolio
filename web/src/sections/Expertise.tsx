import { Section } from '../components/Section'
import { expertise } from '../data/profile'

function FeaturedNetwork() {
  return (
    <span
      aria-hidden
      className="featured-network pointer-events-none relative -my-8 -mr-8 ml-auto w-1/4 shrink-0 self-stretch text-line-featured"
    >
      <svg className="absolute inset-0 size-full" viewBox="0 0 224 168" preserveAspectRatio="xMaxYMax meet">
        <path
          d="M0 168 54 116 108 66 172 26 224 4
             M54 116 142 144 196 94 172 26 142 144 108 66 M196 94 224 72
             M54 116 76 168 M142 144 158 168 M196 94 224 124"
          fill="none"
          stroke="currentColor"
        />
        <g fill="currentColor">
          <circle cx="54" cy="116" r="4" />
          <circle cx="108" cy="66" r="5" />
          <circle cx="172" cy="26" r="4" />
          <circle cx="196" cy="94" r="6" />
          <circle cx="142" cy="144" r="4" />
        </g>
      </svg>
    </span>
  )
}

export function Expertise() {
  return (
    <Section id="expertise" eyebrow="Expertise" title="専門分野">
      <ul className="grid gap-4 md:grid-cols-2">
        {expertise.map(({ icon: Icon, title, description, featured }) =>
          featured ? (
            <li
              key={title}
              className="flex flex-col gap-4 overflow-hidden rounded-16 border border-line-featured bg-primary-subtle p-8 md:col-span-2 md:flex-row md:items-start md:gap-6"
            >
              <Icon aria-hidden className="size-10 shrink-0 text-primary" />
              <div className="min-w-0">
                <h3 className="text-std-28B-150">{title}</h3>
                <p className="mt-2 max-w-2xl text-fg-muted">{description}</p>
              </div>
              <FeaturedNetwork />
            </li>
          ) : (
            <li key={title} className="rounded-16 border border-line-grouped bg-surface-raised p-6">
              <div className="flex items-start gap-3">
                <Icon aria-hidden className="mt-1 size-6 shrink-0 text-primary" />
                <h3 className="text-std-20B-150">{title}</h3>
              </div>
              <p className="mt-4 text-fg-muted">{description}</p>
            </li>
          ),
        )}
      </ul>
    </Section>
  )
}
