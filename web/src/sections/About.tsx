import { MapPin } from 'lucide-react'
import { Section } from '../components/Section'
import { profile } from '../data/profile'

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="自己紹介"
      layout="split"
      meta={
        <p className="flex items-center gap-2">
          <MapPin aria-hidden className="size-5 shrink-0" />
          {profile.location}
        </p>
      }
    >
      <div className="max-w-3xl space-y-4">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  )
}
