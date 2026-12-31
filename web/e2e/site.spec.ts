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

type Rect = Awaited<ReturnType<typeof rectsOf>>[number]

/** 2 つの座標が、丸め誤差の範囲で同じか */
function expectAligned(actual: number, expected: number, name: string) {
  expect(Math.abs(actual - expected), `${name}（${actual} と ${expected}）`).toBeLessThanOrEqual(roundingError)
}

/** 左右に重ならずに並び、縦の範囲が重なっている（同じ行にある）か */
function expectSideBySide(left: Rect, right: Rect) {
  const name = `${left.name} と ${right.name} の横並び`
  expect(left.right, name).toBeLessThanOrEqual(right.left + roundingError)
  expect(left.top, name).toBeLessThan(right.bottom)
  expect(right.top, name).toBeLessThan(left.bottom)
}

/** 上下に重ならずに並んでいるか */
function expectStacked(upper: Rect, lower: Rect) {
  expect(upper.bottom, `${upper.name} と ${lower.name} の縦積み`).toBeLessThanOrEqual(lower.top + roundingError)
}

/** カードが 1 つの行に gap（CSS px）の間隔で並び、一覧の幅を左端から右端まで空きマスなしで埋めているか */
function expectFullRow(list: Rect, cards: Rect[], gap: number) {
  expectAligned(cards[0].left, list.left, `${cards[0].name} の左端`)
  expectAligned(cards[cards.length - 1].right, list.right, `${cards[cards.length - 1].name} の右端`)
  for (const [index, card] of cards.entries()) {
    expectAligned(card.top, cards[0].top, `${card.name} の上端`)
    expectAligned(card.width, cards[0].width, `${card.name} の幅`)
    if (index === 0) continue
    expectSideBySide(cards[index - 1], card)
    expectAligned(card.left - cards[index - 1].right, gap, `${card.name} の左の間隔`)
  }
}

/** 登壇の日付とスライドのタイトル、タイムラインの縦線と点の位置。縦線と点が、決めた大きさで描かれていることも確かめる */
async function timelineRects(page: Page) {
  const talks = page.locator('#writing ol > li')
  const [items, dates, titles, lines, dots] = await Promise.all([
    rectsOf(talks),
    rectsOf(talks.locator('time')),
    rectsOf(talks.locator('p:first-child a')),
    rectsOf(talks.locator('> span[aria-hidden] > span:nth-child(1)')),
    rectsOf(talks.locator('> span[aria-hidden] > span:nth-child(2)')),
  ])
  expect(items.length).toBe(5)
  for (const rects of [dates, titles, lines, dots]) expect(rects.length).toBe(items.length)
  for (const [index, item] of items.entries()) {
    expectAligned(lines[index].width, 1, `${item.name} の縦線の太さ`)
    expectAligned(lines[index].top, item.top, `${item.name} の縦線の上端`)
    expectAligned(lines[index].bottom, item.bottom, `${item.name} の縦線の下端`)
    expectAligned(dots[index].width, 12, `${item.name} の点の幅`)
    expectAligned(dots[index].height, 12, `${item.name} の点の高さ`)
  }
  return dates.map((date, index) => ({ date, title: titles[index], line: lines[index], dot: dots[index] }))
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

/** ページが画面の幅から横にはみ出している長さ（CSS px） */
function pageOverflow(page: Page) {
  return page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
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

  test('情報カードとパネルの外枠はライトで色を分け、どちらのダークでも従来の色を保つ', async ({ page, isMobile }) => {
    const featured = page.locator('#expertise li').first()
    const network = featured.locator('.featured-network')
    const grouped = page.locator('#expertise li:not(:first-child), #certifications li, #architecture ul')
    const toggle = page.getByRole('button', { name: /モードに切り替える$/ })

    const checkTheme = async (dark: boolean) => {
      const subtle = dark ? 'rgb(77, 77, 77)' : 'rgb(230, 230, 230)'
      await expect(featured).toHaveCSS('border-color', dark ? subtle : 'rgb(255, 187, 187)')
      await expect(network).toHaveAttribute('aria-hidden', 'true')
      await expect(network).toBeVisible({ visible: !dark && !isMobile })
      await expect(grouped).toHaveCount(13)
      for (const card of await grouped.all()) {
        await expect(card).toHaveCSS('border-color', dark ? subtle : 'rgb(204, 204, 204)')
      }
      await expect(page.locator('#architecture ul > li').first()).toHaveCSS('border-bottom-color', subtle)
      await expect(page.locator('#expertise > div')).toHaveCSS('border-top-color', subtle)
    }

    await page.goto('/')
    await checkTheme(false)
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.reload()
    await expect(page.locator('html')).not.toHaveAttribute('data-theme')
    await checkTheme(true)
    await toggle.click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
    await checkTheme(false)
    await page.emulateMedia({ colorScheme: 'light' })
    await toggle.click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await checkTheme(true)
  })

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

test.describe('デスクトップのレイアウト', () => {
  test.skip(({ isMobile }) => isMobile)
  test.use({ reducedMotion: 'reduce' })

  test.beforeEach(async ({ page }) => {
    await gotoAndWaitForFonts(page)
  })

  test('About は、左の見出しと右の本文が横に並ぶ', async ({ page }) => {
    const about = page.locator('#about')
    const [heading] = await rectsOf(about.getByRole('heading', { level: 2, name: '自己紹介' }))
    const [location] = await rectsOf(about.getByText('Hokkaido', { exact: true }))
    const [paragraph] = await rectsOf(about.getByText(/^とある地方自治体/))
    expectSideBySide(heading, paragraph)
    expectStacked(heading, location)
    expect(location.right).toBeLessThanOrEqual(paragraph.left + roundingError)
  })

  test('Expertise は、全幅の注目カードの下に 4 枚が 2 列 × 2 行で並び、空きマスがない', async ({ page }) => {
    const [list] = await rectsOf(page.locator('#expertise ul'))
    const cards = await rectsOf(page.locator('#expertise li'))
    expect(cards.length).toBe(5)
    const [featured, ...others] = cards
    const [upperRow, lowerRow] = [others.slice(0, 2), others.slice(2)]
    expectFullRow(list, [featured], 16)
    expectFullRow(list, upperRow, 16)
    expectFullRow(list, lowerRow, 16)
    expectAligned(featured.left, upperRow[0].left, '注目カードと左の列の左端')
    expectAligned(featured.right, upperRow[1].right, '注目カードと右の列の右端')
    expectStacked(featured, upperRow[0])
    expectStacked(upperRow[0], lowerRow[0])

    const featuredCard = page.locator('#expertise li').first()
    const [icon] = await rectsOf(featuredCard.locator('> svg'))
    const [heading] = await rectsOf(featuredCard.getByRole('heading', { level: 3 }))
    expectSideBySide(icon, heading)
  })

  test('専門分野の装飾は md 以上で本文の右に収まり、通常カードのアイコンは見出しの左に並ぶ', async ({ page }) => {
    const featured = page.locator('#expertise li').first()
    const network = featured.locator('.featured-network svg')
    await page.setViewportSize({ width: 767, height: 900 })
    await expect(network).toBeHidden()
    await page.setViewportSize({ width: 768, height: 900 })
    await expect(network).toBeVisible()
    const [card] = await rectsOf(featured)
    const [art] = await rectsOf(network)
    const [text] = await rectsOf(featured.locator('> div'))
    expectSideBySide(text, art)
    expect(art.width / card.width).toBeGreaterThanOrEqual(0.2)
    expect(art.width / card.width).toBeLessThanOrEqual(0.25)
    // 装飾は負のマージンでカードの余白を打ち消し、1px の輪郭のすぐ内側まで広げている
    expectAligned(art.right, card.right - 1, '装飾の右端')
    expectAligned(art.top, card.top + 1, '装飾の上端')
    expectAligned(art.bottom, card.bottom - 1, '装飾の下端')

    const regular = page.locator('#expertise li:not(:first-child)')
    await expect(regular).toHaveCount(4)
    for (const item of await regular.all()) {
      const [icon] = await rectsOf(item.locator('svg'))
      const [heading] = await rectsOf(item.getByRole('heading', { level: 3 }))
      expectSideBySide(icon, heading)
      expectAligned(heading.left - icon.right, 12, 'アイコンと見出しの間隔')
    }
  })

  test('Certifications は、どのグループも横一列に並び、バッジ付きのカードは縦に積まれる', async ({ page }) => {
    const groups = page.locator('#certifications ul')
    await expect(groups).toHaveCount(3)
    for (const [index, { count, hasBadges, gap }] of [
      { count: 2, hasBadges: false, gap: 12 },
      { count: 3, hasBadges: true, gap: 16 },
      { count: 3, hasBadges: true, gap: 16 },
    ].entries()) {
      const group = groups.nth(index)
      const [list] = await rectsOf(group)
      const cards = await rectsOf(group.locator('li'))
      expect(cards.length).toBe(count)
      expectFullRow(list, cards, gap)

      const badges = await rectsOf(group.locator('li img'))
      expect(badges.length).toBe(hasBadges ? count : 0)
      if (!hasBadges) continue
      const names = await rectsOf(group.locator('li > span > span:first-child'))
      const dates = await rectsOf(group.locator('li time'))
      expect(names.length).toBe(count)
      expect(dates.length).toBe(count)
      for (const [i, badge] of badges.entries()) {
        expectAligned(badge.width, 64, `${names[i].name} のバッジの幅`)
        expectAligned(badge.height, 64, `${names[i].name} のバッジの高さ`)
        expectStacked(badge, names[i])
        expectStacked(names[i], dates[i])
        expectAligned(dates[i].bottom, dates[0].bottom, `${names[i].name} の取得日の下端`)
      }
    }
  })

  test('登壇は、日付、タイムラインの軸、タイトルが左から順に並ぶ', async ({ page }) => {
    for (const { date, title, line, dot } of await timelineRects(page)) {
      expectSideBySide(date, title)
      expect(dot.left, `${title.name} の点の左端`).toBeGreaterThanOrEqual(date.right - roundingError)
      expect(dot.right, `${title.name} の点の右端`).toBeLessThanOrEqual(title.left + roundingError)
      expectAligned((dot.left + dot.right) / 2, (line.left + line.right) / 2, `${title.name} の点と縦線の中心`)
    }
  })

  test('構成図の説明は、手順が複数ある流れだけを番号付きリストにする', async ({ page }) => {
    const architecture = page.locator('#architecture')
    for (const { name, steps } of [
      { name: '閲覧の流れ', steps: 3 },
      { name: 'デプロイの流れ', steps: 2 },
      { name: 'インフラの管理', steps: 1 },
    ]) {
      const flow = architecture.getByRole('heading', { level: 4, name, exact: true }).locator('..')
      await expect(flow.locator('ol'), `${name} の番号付きリスト`).toHaveCount(steps > 1 ? 1 : 0)
      await expect(flow.locator('ol > li'), `${name} の手順`).toHaveCount(steps > 1 ? steps : 0)
      await expect(flow.locator('p'), `${name} の段落`).toHaveCount(steps > 1 ? 0 : 1)
    }
  })

  test('設計のポイントは、線で区切った 1 つのパネルで、見出しと解説が横に並ぶ', async ({ page }) => {
    const panel = page.locator('#architecture ul')
    await expect(panel).toHaveCount(1)
    await expect(panel).toHaveCSS('background-color', 'rgb(242, 242, 242)')
    await expect(panel).toHaveCSS('border-radius', '16px')

    const borders = await panel.locator('> li').evaluateAll((rows) =>
      rows.map((row) => {
        const { borderTopWidth, borderBottomWidth } = getComputedStyle(row)
        return { top: parseFloat(borderTopWidth), bottom: parseFloat(borderBottomWidth) }
      }),
    )
    expect(borders.length).toBe(5)
    // 線を前の行の下に引いても次の行の上に引いてもよいので、境目ごとに両方の太さを足して確かめる
    const separators = borders.slice(1).map(({ top }, index) => borders[index].bottom + top)
    expect(separators, '行の境目の線の太さ').toEqual([1, 1, 1, 1])
    expect(borders[0].top, '最初の行の上の線').toBe(0)
    expect(borders[borders.length - 1].bottom, '最後の行の下の線').toBe(0)

    const headings = await rectsOf(panel.getByRole('heading', { level: 4 }))
    const descriptions = await rectsOf(panel.locator('p'))
    expect(headings.length).toBe(5)
    expect(descriptions.length).toBe(5)
    for (const [index, heading] of headings.entries()) expectSideBySide(heading, descriptions[index])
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
    expect(await pageOverflow(page)).toBeLessThanOrEqual(0)
  })

  test.describe('レイアウト', () => {
    test.use({ reducedMotion: 'reduce' })

    test('見出しと本文、日付とタイトルは縦に積まれ、バッジ付きの資格は横に並ぶ', async ({ page }) => {
      await gotoAndWaitForFonts(page)

      const about = page.locator('#about')
      const [aboutHeading] = await rectsOf(about.getByRole('heading', { level: 2, name: '自己紹介' }))
      const [location] = await rectsOf(about.getByText('Hokkaido', { exact: true }))
      const [paragraph] = await rectsOf(about.getByText(/^とある地方自治体/))
      expectStacked(aboutHeading, location)
      expectStacked(location, paragraph)

      const badgeCards = page.locator('#certifications li').filter({ has: page.locator('img') })
      const badges = await rectsOf(badgeCards.locator('img'))
      const texts = await rectsOf(badgeCards.locator('> span'))
      expect(badges.length).toBe(6)
      expect(texts.length).toBe(6)
      for (const [index, badge] of badges.entries()) expectSideBySide(badge, texts[index])

      for (const { date, title, line, dot } of await timelineRects(page)) {
        expectStacked(date, title)
        expect(dot.right, `${title.name} の点の右端`).toBeLessThanOrEqual(date.left + roundingError)
        expectAligned((dot.left + dot.right) / 2, (line.left + line.right) / 2, `${title.name} の点と縦線の中心`)
      }

      const panel = page.locator('#architecture ul')
      const headings = await rectsOf(panel.getByRole('heading', { level: 4 }))
      const descriptions = await rectsOf(panel.locator('p'))
      expect(headings.length).toBe(5)
      expect(descriptions.length).toBe(5)
      for (const [index, heading] of headings.entries()) expectStacked(heading, descriptions[index])

      expect(await pageOverflow(page)).toBeLessThanOrEqual(0)
    })

    test('幅 320px で文字を 1.5 倍にしても、資格のカードから文字がはみ出さない', async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 640 })
      await gotoAndWaitForFonts(page)
      await page.evaluate(() => {
        document.documentElement.style.fontSize = '24px'
      })
      // 資格の名前が実際に拡大されていないと、はみ出しを確かめたことにならない
      const names = page.locator('#certifications li > span > span:first-child')
      await expect(names).toHaveCount(8)
      for (const name of await names.all()) await expect(name).toHaveCSS('font-size', '24px')
      const cards = await page.locator('#certifications li').evaluateAll((elements) =>
        elements.map((element) => ({
          name: element.textContent,
          textOverflow: element.scrollWidth - element.clientWidth,
          right: element.getBoundingClientRect().right,
          listRight: element.parentElement?.getBoundingClientRect().right ?? NaN,
        })),
      )
      expect(cards.length).toBe(8)
      for (const { name, textOverflow, right, listRight } of cards) {
        expect(textOverflow, `${name} の文字のはみ出し`).toBeLessThanOrEqual(0)
        expect(right, `${name} のカードの右端`).toBeLessThanOrEqual(listRight + roundingError)
      }
    })
  })
})
