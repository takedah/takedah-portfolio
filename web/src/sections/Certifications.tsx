import { Award } from 'lucide-react'
import { Section } from '../components/Section'
import { certifications } from '../data/profile'

export function Certifications() {
  return (
    <Section id="certifications" eyebrow="Certifications" title="資格">
      <div className="space-y-10">
        {certifications.map((group) => {
          const hasBadges = group.items.some((item) => Boolean(item.badge))
          return (
            <div key={group.title}>
              <h3 className="text-std-20B-150">{group.title}</h3>
              <ul className={hasBadges ? 'mt-4 grid gap-4 md:grid-cols-3' : 'mt-4 grid gap-3 sm:grid-cols-2'}>
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className={
                      hasBadges
                        ? 'flex items-center gap-4 rounded-12 border border-line-grouped bg-surface-raised p-4 md:h-full md:flex-col md:items-start'
                        : 'flex items-center gap-4 rounded-12 border border-line-grouped bg-surface-raised p-4'
                    }
                  >
                    {item.badge ? (
                      <img src={item.badge} alt="" width={64} height={64} loading="lazy" className="size-16 shrink-0" />
                    ) : (
                      <Award aria-hidden className="size-6 shrink-0 text-primary" />
                    )}
                    <span className={hasBadges ? 'min-w-0 wrap-anywhere md:flex md:flex-1 md:flex-col' : 'min-w-0 wrap-anywhere'}>
                      <span className="block text-std-16B-170">{item.name}</span>
                      {item.acquired && (
                        <span className={hasBadges ? 'block text-fg-muted md:mt-auto' : 'block text-fg-muted'}>
                          取得日{' '}
                          <time dateTime={item.acquired} className="tabular-nums">
                            {item.acquired}
                          </time>
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
