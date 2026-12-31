import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

type Props = {
  id: string
  eyebrow: string
  title: string
  /** 見出しの下に添える補足 */
  meta?: ReactNode
  /** stack は見出しと本文を縦に積む。split は md 以上で、左に見出し、右に本文を並べる */
  layout?: 'stack' | 'split'
  children: ReactNode
}

export function Section({ id, eyebrow, title, meta, layout = 'stack', children }: Props) {
  const reduceMotion = useReducedMotion()
  const split = layout === 'split'

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-5xl px-6">
      <motion.div
        className="border-t border-line-subtle py-16 md:py-24"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className={split ? 'md:grid md:grid-cols-12 md:gap-12' : undefined}>
          <div className={split ? 'md:col-span-4' : undefined}>
            <p className="text-std-16B-170 text-primary">{eyebrow}</p>
            <h2 id={`${id}-title`} className="mt-1 text-std-32B-150">
              {title}
            </h2>
            {meta && <div className="mt-4 text-fg-muted">{meta}</div>}
          </div>
          <div className={split ? 'mt-8 md:col-span-8 md:mt-0' : 'mt-8'}>{children}</div>
        </div>
      </motion.div>
    </section>
  )
}
