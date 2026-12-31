import { ExternalLink } from 'lucide-react'
import architectureUrl from '../assets/architecture.svg'
import { Section } from '../components/Section'
import { architecture, designPoints, flows } from '../data/architecture'

export function Architecture() {
  return (
    <Section id="architecture" eyebrow="Architecture" title="このサイトの構成">
      <p className="max-w-3xl">{architecture.intro}</p>

      <div className="mt-8 rounded-16 border border-line-subtle bg-surface-raised p-2">
        <div
          tabIndex={0}
          role="region"
          aria-label="構成図（横にスクロールできます）"
          className="overflow-x-auto rounded-8 bg-diagram-surface p-4"
        >
          <img
            src={architectureUrl}
            alt="このサイトの構成図。内容は図の下の「構成図の説明」に書いています。"
            width={1052}
            height={600}
            className="h-auto w-full min-w-[720px]"
          />
        </div>
      </div>

      <h3 className="mt-12 text-std-20B-150">構成図の説明</h3>
      <div className="mt-4 grid gap-8 md:grid-cols-3">
        {flows.map((flow) => (
          <div key={flow.title} className="border-t border-line-subtle pt-4">
            <h4 className="text-std-17B-170">{flow.title}</h4>
            {flow.steps.length > 1 ? (
              <ol className="mt-2 list-decimal space-y-2 pl-6 text-fg-muted">
                {flow.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            ) : (
              <p className="mt-2 text-fg-muted">{flow.steps[0]}</p>
            )}
          </div>
        ))}
      </div>

      <h3 className="mt-12 text-std-20B-150">設計のポイント</h3>
      <ul className="mt-4 divide-y divide-line-subtle rounded-16 border border-line-grouped bg-surface-raised">
        {designPoints.map(({ icon: Icon, title, description }) => (
          <li key={title} className="p-6 md:grid md:grid-cols-12 md:items-start md:gap-8">
            <div className="flex items-start gap-3 md:col-span-4">
              <Icon aria-hidden className="mt-1 size-6 shrink-0 text-primary" />
              <h4 className="text-std-20B-150">{title}</h4>
            </div>
            <p className="mt-2 text-fg-muted md:col-span-8 md:mt-0">{description}</p>
          </li>
        ))}
      </ul>

      <p className="mt-12">
        <a
          href={architecture.repositoryUrl}
          className="group inline-flex min-h-11 min-w-11 items-center justify-center rounded-8 border border-line bg-surface px-6 py-3 text-std-16B-170 text-fg transition-colors duration-150 ease-hover hover:bg-surface-raised focus-visible:transition-none active:bg-surface-raised active:duration-100 active:ease-press"
        >
          <span className="inline-flex items-center gap-2 motion-safe:transition-transform motion-safe:duration-100 motion-safe:ease-press motion-safe:group-active:scale-95">
            GitHub でコードを見る
            <ExternalLink aria-hidden className="size-5" />
          </span>
        </a>
      </p>
      <p className="mt-2 text-fg-muted">{architecture.repositoryNote}</p>
    </Section>
  )
}
