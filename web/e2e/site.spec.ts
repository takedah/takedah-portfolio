import type { Locator, Page } from '@playwright/test'
import { expect, test } from './fixtures'

const sectionTitles = ['自己紹介', '専門分野', '資格', 'アウトプット', '公開リポジトリ', 'このサイトの構成']

// 端末のピクセル比が整数でないときの、座標の丸め誤差（CSS px）
const roundingError = 0.05

/** 画面の描画とフォントの読み込みを待つ。寸法を測っている途中で、要素の大きさが変わらないようにする */
async function gotoAndWaitForFonts(page: Page) {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.evaluate(async () => {
    await document.fonts.ready
  })
}

function rectsOf(locator: Locator) {
  return locator.evaluateAll((elements) =>
    elements.map((element) => {
      const { top, right, bottom, left, width, height } = element.getBoundingClientRect()
      return { name: element.getAttribute('aria-label') ?? element.textContent, top, right, bottom, left, width, height }
    }),
  )
}

/** 隣り合う要素のすき間。同じ行に並ぶ要素は左右の間隔、折り返した要素は前の行の下端からの間隔を返す */
function gapsBetween(rects: Awaited<ReturnType<typeof rectsOf>>) {
  let rowBottom = rects[0].bottom
  return rects.slice(1).map((current, index) => {
    const previous = rects[index]
    const name = `${previous.name} と ${current.name} の間隔`
    if (current.top < previous.bottom && previous.top < current.bottom) {
      rowBottom = Math.max(rowBottom, current.bottom)
      return { name, gap: current.left - previous.right }
    }
    const gap = current.top - rowBottom
    rowBottom = current.bottom
    return { name, gap }
  })
}

/** box-shadow に、透明でない影が含まれるか。rgb() と rgba() 以外の色が混ざった値は判定できないので、エラーにする */
function hasVisibleShadow(boxShadow: string) {
  if (boxShadow === 'none') return false
  const color = /rgba?\(([^)]+)\)/g
  const alphas = [...boxShadow.matchAll(color)].map(([, channels]) => Number(channels.split(',')[3] ?? 1))
  const onlyLengthsRemain = /^(?:inset|px|[\d.e\s,-])*$/.test(boxShadow.replace(color, ''))
  if (alphas.length === 0 || alphas.some(Number.isNaN) || !onlyLengthsRemain) {
    throw new Error(`box-shadow の色を読み取れません: ${boxShadow}`)
  }
  return alphas.some((alpha) => alpha !== 0)
}

/** 要素とその内側で動いている CSS の遷移が、すべて終わるまで待つ */
function waitForTransitions(locator: Locator) {
  return locator.evaluate(async (element) => {
    await Promise.allSettled(element.getAnimations({ subtree: true }).map((animation) => animation.finished))
  })
}

function cardStyle(card: Locator) {
  return card.evaluate((element) => {
    const { backgroundColor, borderColor, boxShadow } = getComputedStyle(element)
    return { backgroundColor, borderColor, boxShadow }
  })
}

test('本番と同じ CSP の下で、主要なセクションが表示される', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'takedah' })).toBeVisible()
  for (const name of sectionTitles) {
    const heading = page.getByRole('heading', { level: 2, name })
    await heading.scrollIntoViewIfNeeded()
    await expect(heading).toBeVisible()
  }
})

test('バッジ画像と Noto Sans JP のフォントが読み込まれる', async ({ page }) => {
  await page.goto('/')
  const images = await page.locator('img').all()
  expect(images.length).toBeGreaterThan(0)
  for (const image of images) {
    await image.scrollIntoViewIfNeeded()
    await expect
      .poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0))
      .toBe(true)
  }
  const fontLoaded = await page.evaluate(async () => {
    await document.fonts.ready
    return [...document.fonts].some((font) => font.family.includes('Noto Sans JP') && font.status === 'loaded')
  })
  expect(fontLoaded).toBe(true)
})

test.describe('テーマ', () => {
  test.use({ colorScheme: 'light' })

  test('テーマを切り替えると、再読み込みしても選んだテーマが続く', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'ダークモードに切り替える' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(26, 26, 26)')
    await expect(page.getByRole('button', { name: 'ライトモードに切り替える' })).toBeVisible()
  })

  test('localStorage を使えなくても表示され、テーマを切り替えられる', async ({ page }) => {
    // localStorage を使おうとすると、保存を禁止したブラウザと同じ例外が起きるようにする
    await page.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', {
        get() {
          throw new DOMException('The operation is insecure.', 'SecurityError')
        },
      })
    })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1, name: 'takedah' })).toBeVisible()
    await page.getByRole('button', { name: 'ダークモードに切り替える' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  })

  test('キーボードだけでテーマを切り替えられ、DADS のフォーカス表示が出る', async ({ page }) => {
    await page.goto('/')
    const toggle = page.getByRole('button', { name: 'ダークモードに切り替える' })
    for (let i = 0; i < 10 && !(await toggle.evaluate((element) => element === document.activeElement)); i++) {
      await page.keyboard.press('Tab')
    }
    await expect(toggle).toBeFocused()
    await expect(toggle).toHaveCSS('outline-style', 'solid')
    await expect(toggle).toHaveCSS('outline-width', '4px')
    await page.keyboard.press('Enter')
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  })

  test('OS の設定によるダークと、手動で選んだダークで、カードと構成図の見た目が同じになる', async ({ page }) => {
    const html = page.locator('html')
    const interactiveCard = page.locator('#projects a').first()
    const groupedCard = page.locator('#certifications li').first()
    const diagram = page.getByRole('region', { name: '構成図（横にスクロールできます）' })

    await page.goto('/')
    await expect(diagram).toHaveCSS('background-color', 'rgb(255, 255, 255)')
    expect(hasVisibleShadow((await cardStyle(interactiveCard)).boxShadow)).toBe(true)

    const cardStyles = async () => ({
      interactive: await cardStyle(interactiveCard),
      grouped: await cardStyle(groupedCard),
    })
    const expectDark = async () => {
      await expect(interactiveCard).toHaveCSS('background-color', 'rgb(51, 51, 51)')
      await expect(interactiveCard).toHaveCSS('border-color', 'rgb(127, 127, 127)')
      await expect.poll(async () => hasVisibleShadow((await cardStyle(interactiveCard)).boxShadow)).toBe(false)
      await expect(groupedCard).toHaveCSS('background-color', 'rgb(51, 51, 51)')
      await expect(diagram).toHaveCSS('background-color', 'rgb(255, 255, 255)')
    }

    await page.emulateMedia({ colorScheme: 'dark' })
    await page.reload()
    await expect(html).not.toHaveAttribute('data-theme')
    await expectDark()
    const osDark = await cardStyles()

    await page.emulateMedia({ colorScheme: 'light' })
    await page.reload()
    await expect(html).not.toHaveAttribute('data-theme')
    await page.getByRole('button', { name: 'ダークモードに切り替える' }).click()
    await expect(html).toHaveAttribute('data-theme', 'dark')
    await expectDark()
    // 影は少しずつ消え、透明になったあとも位置にわずかな端数が残るので、変化が終わって値がそろうまで待つ
    await expect.poll(cardStyles).toEqual(osDark)
  })
})

for (const { colorScheme, background } of [
  { colorScheme: 'light', background: 'rgb(255, 255, 255)' },
  { colorScheme: 'dark', background: 'rgb(26, 26, 26)' },
] as const) {
  test.describe(`フォーカス表示（${colorScheme}）`, () => {
    test.use({ colorScheme })

    test('影を持つカードでも、黒の外枠と黄色の内枠が両方出る', async ({ page }) => {
      await page.goto('/')
      await expect(page.locator('body')).toHaveCSS('background-color', background)
      const card = page.locator('#projects a').first()
      // 先にキーを押して、focus() でもキーボード操作と同じ :focus-visible になるようにする
      await page.keyboard.press('Tab')
      await card.focus()
      await expect(card).toBeFocused()
      await expect(card).toHaveCSS('outline-style', 'solid')
      await expect(card).toHaveCSS('outline-width', '4px')
      await expect(card).toHaveCSS('outline-color', 'rgb(0, 0, 0)')
      await expect(card).toHaveCSS('outline-offset', '2px')
      await expect(card).toHaveCSS('box-shadow', 'rgb(255, 212, 61) 0px 0px 0px 2px')
    })

    test('どのリンクとボタンでも、フォーカスした直後から黒の外枠と黄色の内枠が出る', async ({ page }) => {
      await gotoAndWaitForFonts(page)
      await expect(page.locator('body')).toHaveCSS('background-color', background)
      await page.keyboard.press('Tab')
      // 枠の色が少しずつ変わる場合も見つけられるように、フォーカスと同じ処理の中で値を読む
      const focused = await page.locator('a:visible, button:visible, [tabindex="0"]').evaluateAll((elements) =>
        elements.map((element) => {
          element.focus({ preventScroll: true })
          const { outlineStyle, outlineWidth, outlineColor, outlineOffset, boxShadow } = getComputedStyle(element)
          return {
            name: element.getAttribute('aria-label') ?? element.textContent,
            style: { outlineStyle, outlineWidth, outlineColor, outlineOffset, boxShadow },
          }
        }),
      )
      expect(focused.length).toBeGreaterThan(0)
      for (const { name, style } of focused) {
        expect(style, `${name} のフォーカス表示`).toEqual({
          outlineStyle: 'solid',
          outlineWidth: '4px',
          outlineColor: 'rgb(0, 0, 0)',
          outlineOffset: '2px',
          boxShadow: 'rgb(255, 212, 61) 0px 0px 0px 2px',
        })
      }
    })
  })
}

test.describe('ヒット領域', () => {
  // セクションが現れる動きで座標が変わらないようにする
  test.use({ reducedMotion: 'reduce' })

  test('独立したコントロールは 44px 以上で、隣との間隔が 16px 以上ある', async ({ page, isMobile }) => {
    await gotoAndWaitForFonts(page)
    const groups = [
      // スマートフォンではナビのリンクを表示しないので、ブランドリンクとテーマの切り替えだけになる
      { controls: page.locator('header').locator('a:visible, button:visible'), count: isMobile ? 2 : 8 },
      { controls: page.locator('#top a'), count: 3 },
      { controls: page.locator('#writing ul').first().locator('a'), count: 2 },
      { controls: page.locator('#projects a'), count: 2 },
      { controls: page.getByRole('link', { name: 'GitHub でコードを見る' }), count: 1 },
    ]
    for (const { controls, count } of groups) {
      await expect(controls).toHaveCount(count)
      const rects = await rectsOf(controls)
      for (const { name, width, height } of rects) {
        expect(width, `${name} の幅`).toBeGreaterThanOrEqual(44 - roundingError)
        expect(height, `${name} の高さ`).toBeGreaterThanOrEqual(44 - roundingError)
      }
      for (const { name, gap } of gapsBetween(rects)) {
        expect(gap, name).toBeGreaterThanOrEqual(16 - roundingError)
      }
    }
  })

  test('記事と登壇のリンクは 28px より高く、上下に並ぶリンクの間隔が 8px 以上ある', async ({ page }) => {
    await gotoAndWaitForFonts(page)
    // クラスの付け忘れも見つけられるように、クラスを使わずに「主な記事」と「登壇」のリンクを選ぶ
    for (const list of [page.locator('#writing ul').nth(1), page.locator('#writing ol')]) {
      const links = await list.locator('a').evaluateAll((elements) =>
        elements.map((element) => {
          const { display, paddingTop, paddingBottom, textDecorationLine } = getComputedStyle(element)
          return {
            name: element.textContent,
            isProseLink: element.classList.contains('prose-link'),
            textDecorationLine,
            display,
            paddingTop: parseFloat(paddingTop),
            paddingBottom: parseFloat(paddingBottom),
            height: element.getBoundingClientRect().height,
          }
        }),
      )
      expect(links.length).toBeGreaterThan(0)
      for (const { name, isProseLink, textDecorationLine, display, paddingTop, paddingBottom, height } of links) {
        expect(isProseLink, `${name} の prose-link クラス`).toBe(true)
        expect(textDecorationLine, `${name} の下線`).toBe('underline')
        expect(['inline-block', 'block'], `${name} の display`).toContain(display)
        expect(paddingTop, `${name} の上のパディング`).toBeGreaterThanOrEqual(6 - roundingError)
        expect(paddingBottom, `${name} の下のパディング`).toBeGreaterThanOrEqual(6 - roundingError)
        expect(height, `${name} の高さ`).toBeGreaterThan(28)
      }
    }

    const talks = await page.locator('#writing ol > li').evaluateAll((items) =>
      items.map((item) => {
        const [slide, event] = [...item.querySelectorAll('a')].map((link) => link.getBoundingClientRect())
        return { name: item.textContent, gap: event.top - slide.bottom }
      }),
    )
    expect(talks.length).toBeGreaterThan(0)
    for (const { name, gap } of talks) {
      expect(gap, `${name} のリンクの間隔`).toBeGreaterThanOrEqual(8 - roundingError)
    }
  })
})

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test.describe(`ボタンの押下（reducedMotion: ${reducedMotion}）`, () => {
    // マウスのボタンを押したままにして :active を確かめるので、タッチの端末では実行しない
    test.skip(({ isMobile }) => isMobile)
    test.use({ reducedMotion })

    test('外形は変わらず、動きを減らす設定でなければ内側だけが縮む', async ({ page }) => {
      await gotoAndWaitForFonts(page)
      const hero = page.locator('#top')
      for (const control of [
        page.getByRole('button', { name: 'ダークモードに切り替える' }),
        hero.getByRole('link', { name: 'GitHub' }),
        hero.getByRole('link', { name: 'Qiita' }),
      ]) {
        const content = control.locator('> span')
        const expectScale = async (scale: string) => {
          await waitForTransitions(control)
          await expect(content).toHaveCSS('scale', scale)
          await expect(content).toHaveCSS('transform', 'none')
        }
        const [before] = await rectsOf(control)
        await page.mouse.move((before.left + before.right) / 2, (before.top + before.bottom) / 2)
        await expect.poll(() => control.evaluate((element) => element.matches(':hover'))).toBe(true)
        // 縮むのは押したときだけで、ホバーでは縮まない
        await expectScale('none')
        try {
          await page.mouse.down()
          await expect.poll(() => control.evaluate((element) => element.matches(':active'))).toBe(true)
          await expectScale(reducedMotion === 'reduce' ? 'none' : '0.95')
          const [pressed] = await rectsOf(control)
          expect({ width: pressed.width, height: pressed.height }).toEqual({ width: before.width, height: before.height })
          expect(await control.evaluate((element) => element.matches(':active'))).toBe(true)
        } finally {
          // リンクの上で離すと外部のサイトへ移動するので、外へ動かしてから離す
          await page.mouse.move(0, 0)
          await page.mouse.up()
        }
      }
      await expect(page).toHaveURL('/')
    })
  })
}

test.describe('デスクトップ', () => {
  test.skip(({ isMobile }) => isMobile)

  test('ナビのリンクで、ページ内の各セクションへ移動する', async ({ page }) => {
    await page.goto('/')
    const nav = page.getByRole('navigation', { name: 'ページ内' })
    for (const [label, id] of [
      ['About', 'about'],
      ['Expertise', 'expertise'],
      ['Certifications', 'certifications'],
      ['Writing', 'writing'],
      ['Projects', 'projects'],
      ['Architecture', 'architecture'],
    ]) {
      await nav.getByRole('link', { name: label }).click()
      await expect(page).toHaveURL(new RegExp(`#${id}$`))
      await expect(page.locator(`#${id}`)).toBeInViewport()
    }
  })
})

test.describe('動きを減らす設定', () => {
  test.use({ reducedMotion: 'reduce' })

  test('動きを減らす設定では、画面外のセクションも最初から表示されている', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('#architecture > div')).toHaveCSS('opacity', '1')
  })
})

test.describe('スマートフォン', () => {
  test.skip(({ isMobile }) => !isMobile)

  test('スマートフォンの幅で、横にはみ出さずに表示される', async ({ page }) => {
    await page.goto('/')
    const nav = page.getByRole('navigation', { name: 'ページ内' })
    await expect(nav.getByRole('link', { name: 'About' })).toBeHidden()
    await expect(page.getByRole('button', { name: /モードに切り替える$/ })).toBeVisible()
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(0)
  })
})
