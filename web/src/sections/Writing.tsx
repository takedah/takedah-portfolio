import { ExternalLink } from 'lucide-react'
import { Section } from '../components/Section'
import { articles, talks, writing } from '../data/profile'

export function Writing() {
  return (
    <Section id="writing" eyebrow="Writing & Talks" title="アウトプット">
      <ul className="grid gap-4 md:grid-cols-2">
        {writing.map((item) => (
          <li key={item.url}>
            <a
              href={item.url}
              className="group flex min-h-11 min-w-11 items-start justify-between gap-4 rounded-16 border border-line bg-surface-card p-6 shadow-card transition-[border-color,box-shadow] duration-150 ease-hover hover:border-primary hover:shadow-card-hover focus-visible:transition-none active:border-primary-hover active:shadow-card active:duration-100 active:ease-press"
            >
              <span>
                <span className="block text-std-20B-150 transition-colors duration-150 ease-hover group-hover:text-primary group-active:text-primary-hover group-active:duration-100 group-active:ease-press">
                  {item.label}
                </span>
                <span className="mt-2 block text-fg-muted">{item.description}</span>
              </span>
              <ExternalLink aria-hidden className="size-5 shrink-0 text-fg-muted" />
            </a>
          </li>
        ))}
      </ul>

      <h3 className="mt-12 text-std-20B-150">主な記事</h3>
      <ul className="mt-4 divide-y divide-line-subtle">
        {articles.map((article) => (
          <li key={article.url} className="py-6 first:pt-0 last:pb-0">
            <a href={article.url} className="prose-link inline-block py-1.5 text-std-17B-170">
              {article.title}
            </a>
            <p className="mt-1 max-w-3xl text-fg-muted">{article.summary}</p>
          </li>
        ))}
      </ul>

      <h3 className="mt-12 text-std-20B-150">登壇</h3>
      <ol className="mt-4">
        {talks.map((talk) => (
          <li
            key={talk.slidesUrl}
            className="relative pb-8 pl-7 last:pb-0 md:flex md:items-start md:gap-8 md:pl-0"
          >
            {/* タイムラインの軸。md 以上では、日付の列（w-32）と内容の列の間（gap-8）に置く */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 flex w-3 justify-center md:left-32 md:w-8"
            >
              <span className="h-full w-px bg-line-subtle" />
              <span className="absolute top-2 size-3 rounded-full bg-primary md:top-4" />
            </span>
            <time
              dateTime={talk.date}
              className="block text-std-16N-170 text-fg-muted tabular-nums md:w-32 md:shrink-0 md:pt-2"
            >
              {talk.date}
            </time>
            <div className="mt-1 min-w-0 flex-1 md:mt-0">
              <p>
                <a href={talk.slidesUrl} className="prose-link inline-block py-1.5 text-std-17B-170">
                  {talk.title}
                </a>
              </p>
              <p className="mt-2 text-fg-muted">
                <a href={talk.eventUrl} className="prose-link inline-block py-1.5">
                  {talk.event}
                </a>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
