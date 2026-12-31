import { BookOpen, FolderGit2, Presentation } from 'lucide-react'
import avatarUrl from '../assets/avatar.jpg'
import { links, profile } from '../data/profile'

const primaryButton =
  'group inline-flex min-h-11 min-w-11 items-center justify-center rounded-8 bg-primary px-6 py-3 text-std-16B-170 text-on-primary transition-colors duration-150 ease-hover hover:bg-primary-hover focus-visible:transition-none active:bg-primary-hover active:duration-100 active:ease-press'
const secondaryButton =
  'group inline-flex min-h-11 min-w-11 items-center justify-center rounded-8 border border-line bg-surface px-6 py-3 text-std-16B-170 text-fg transition-colors duration-150 ease-hover hover:bg-surface-raised focus-visible:transition-none active:bg-surface-raised active:duration-100 active:ease-press'
// 押下時は、ヒット領域を保つためにボタンの外形を変えず、内側のアイコンとラベルだけを縮める
const buttonContent =
  'inline-flex items-center gap-2 motion-safe:transition-transform motion-safe:duration-100 motion-safe:ease-press motion-safe:group-active:scale-95'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden
        className="bg-network absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />
      <div className="relative mx-auto flex max-w-5xl flex-col gap-10 px-6 py-16 md:flex-row-reverse md:items-center md:justify-between md:py-24">
        <img
          src={avatarUrl}
          alt=""
          width={160}
          height={160}
          className="size-32 shrink-0 rounded-full border-4 border-surface object-cover shadow-card-hover ring-1 ring-line-subtle md:size-40"
        />
        <div>
          <p className="text-std-16B-170 text-primary">{profile.role}</p>
          <h1 className="mt-2 text-std-45B-140 md:text-dsp-64B-140">{profile.name}</h1>
          <p className="mt-6 max-w-2xl text-std-20N-150 text-fg-muted">{profile.tagline}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={links.qiita} className={primaryButton}>
              <span className={buttonContent}>
                <BookOpen aria-hidden className="size-5" />
                Qiita
              </span>
            </a>
            <a href={links.github} className={secondaryButton}>
              <span className={buttonContent}>
                <FolderGit2 aria-hidden className="size-5" />
                GitHub
              </span>
            </a>
            <a href={links.speakerDeck} className={secondaryButton}>
              <span className={buttonContent}>
                <Presentation aria-hidden className="size-5" />
                Speaker Deck
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
