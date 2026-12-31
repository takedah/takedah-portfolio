---
version: alpha
name: "takedah Portfolio Design System"
description: "Design system for the takedah portfolio site. It keeps the Digital Agency Design System (DADS v2) tokens and accessibility rules as the foundation and applies Apple Human Interface Guidelines principles to hierarchy, dark mode surfaces, hit targets, and motion."
colors:
  primary: "#ce0000"
  light:
    surface: "#ffffff"
    surface-raised: "#f2f2f2"
    surface-card: "#ffffff"
    fg: "#333333"
    fg-muted: "#666666"
    primary: "#ce0000"
    primary-hover: "#a90000"
    primary-subtle: "#fdeeee"
    on-primary: "#ffffff"
    link: "#00118f"
    link-visited: "#8b008b"
  dark:
    surface: "#1a1a1a"
    surface-raised: "#333333"
    surface-card: "#333333"
    fg: "#f2f2f2"
    fg-muted: "#b3b3b3"
    primary: "#ff7171"
    primary-hover: "#ff9696"
    primary-subtle: "#620000"
    on-primary: "#1a1a1a"
    link: "#9db7f9"
    link-visited: "#ff8eff"
typography:
  display:
    fontFamily: '"Noto Sans JP Variable", "Noto Sans JP", sans-serif'
    fontSize: "4rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0em"
  h1:
    fontFamily: '"Noto Sans JP Variable", "Noto Sans JP", sans-serif'
    fontSize: "2.8125rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0em"
  h2:
    fontFamily: '"Noto Sans JP Variable", "Noto Sans JP", sans-serif'
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.01em"
  h3-featured:
    fontFamily: '"Noto Sans JP Variable", "Noto Sans JP", sans-serif'
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.01em"
  h3:
    fontFamily: '"Noto Sans JP Variable", "Noto Sans JP", sans-serif'
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.02em"
  lead:
    fontFamily: '"Noto Sans JP Variable", "Noto Sans JP", sans-serif'
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.02em"
  brand:
    fontFamily: '"Noto Sans JP Variable", "Noto Sans JP", sans-serif'
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.6
    letterSpacing: "0.02em"
  item-title:
    fontFamily: '"Noto Sans JP Variable", "Noto Sans JP", sans-serif'
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.7
    letterSpacing: "0.02em"
  body:
    fontFamily: '"Noto Sans JP Variable", "Noto Sans JP", sans-serif'
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0.02em"
  label:
    fontFamily: '"Noto Sans JP Variable", "Noto Sans JP", sans-serif'
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.7
    letterSpacing: "0.02em"
  meta-numeric:
    fontFamily: '"Noto Sans JP Variable", "Noto Sans JP", sans-serif'
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0.02em"
    fontFeature: '"tnum"'
rounded:
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1rem"
  full: "9999px"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  2xl: "4rem"
  3xl: "6rem"
  hit-target: "2.75rem"
motion:
  press:
    duration: "100ms"
    timingFunction: "ease-out"
  hover:
    duration: "150ms"
    timingFunction: "cubic-bezier(0.2, 0, 0, 1)"
  reveal:
    duration: "500ms"
    timingFunction: "ease-out"
components:
  page:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.fg}"
    typography: "{typography.body}"
  page-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.fg}"
    typography: "{typography.body}"
  page-muted:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.fg-muted}"
    typography: "{typography.body}"
  page-muted-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.fg-muted}"
    typography: "{typography.body}"
  hero-title:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.fg}"
    typography: "{typography.display}"
  hero-title-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.fg}"
    typography: "{typography.display}"
  hero-title-mobile:
    typography: "{typography.h1}"
  hero-lead:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.fg-muted}"
    typography: "{typography.lead}"
  hero-lead-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.fg-muted}"
    typography: "{typography.lead}"
  section-eyebrow:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.primary}"
    typography: "{typography.label}"
  section-eyebrow-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.primary}"
    typography: "{typography.label}"
  section-title:
    typography: "{typography.h2}"
  header-brand:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.fg}"
    typography: "{typography.brand}"
  header-brand-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.fg}"
    typography: "{typography.brand}"
  nav-link:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.fg-muted}"
    typography: "{typography.body}"
  nav-link-hover:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.primary}"
  nav-link-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.fg-muted}"
    typography: "{typography.body}"
  nav-link-dark-hover:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.primary}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.light.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
  button-primary-hover:
    backgroundColor: "{colors.light.primary-hover}"
    textColor: "{colors.light.on-primary}"
  button-primary-dark:
    backgroundColor: "{colors.dark.primary}"
    textColor: "{colors.dark.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
  button-primary-dark-hover:
    backgroundColor: "{colors.dark.primary-hover}"
    textColor: "{colors.dark.on-primary}"
  button-secondary:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.fg}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
  button-secondary-hover:
    backgroundColor: "{colors.light.surface-raised}"
    textColor: "{colors.light.fg}"
  button-secondary-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.fg}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
  button-secondary-dark-hover:
    backgroundColor: "{colors.dark.surface-raised}"
    textColor: "{colors.dark.fg}"
  button-icon:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.fg}"
    rounded: "{rounded.sm}"
    size: "{spacing.hit-target}"
  button-icon-hover:
    backgroundColor: "{colors.light.surface-raised}"
    textColor: "{colors.light.fg}"
  button-icon-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.fg}"
    rounded: "{rounded.sm}"
    size: "{spacing.hit-target}"
  button-icon-dark-hover:
    backgroundColor: "{colors.dark.surface-raised}"
    textColor: "{colors.dark.fg}"
  card-interactive:
    backgroundColor: "{colors.light.surface-card}"
    textColor: "{colors.light.fg}"
    typography: "{typography.h3}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  card-interactive-hover:
    backgroundColor: "{colors.light.surface-card}"
    textColor: "{colors.light.primary}"
  card-interactive-active:
    backgroundColor: "{colors.light.surface-card}"
    textColor: "{colors.light.primary-hover}"
  card-interactive-muted:
    backgroundColor: "{colors.light.surface-card}"
    textColor: "{colors.light.fg-muted}"
    typography: "{typography.body}"
  card-interactive-dark:
    backgroundColor: "{colors.dark.surface-card}"
    textColor: "{colors.dark.fg}"
    typography: "{typography.h3}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  card-interactive-dark-hover:
    backgroundColor: "{colors.dark.surface-card}"
    textColor: "{colors.dark.primary}"
  card-interactive-dark-active:
    backgroundColor: "{colors.dark.surface-card}"
    textColor: "{colors.dark.primary-hover}"
  card-interactive-dark-muted:
    backgroundColor: "{colors.dark.surface-card}"
    textColor: "{colors.dark.fg-muted}"
    typography: "{typography.body}"
  card-grouped:
    backgroundColor: "{colors.light.surface-raised}"
    textColor: "{colors.light.fg}"
    typography: "{typography.h3}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  card-grouped-muted:
    backgroundColor: "{colors.light.surface-raised}"
    textColor: "{colors.light.fg-muted}"
    typography: "{typography.body}"
  card-grouped-accent:
    backgroundColor: "{colors.light.surface-raised}"
    textColor: "{colors.light.primary}"
  card-grouped-dark:
    backgroundColor: "{colors.dark.surface-raised}"
    textColor: "{colors.dark.fg}"
    typography: "{typography.h3}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  card-grouped-dark-muted:
    backgroundColor: "{colors.dark.surface-raised}"
    textColor: "{colors.dark.fg-muted}"
    typography: "{typography.body}"
  card-grouped-dark-accent:
    backgroundColor: "{colors.dark.surface-raised}"
    textColor: "{colors.dark.primary}"
  card-certification:
    backgroundColor: "{colors.light.surface-raised}"
    textColor: "{colors.light.fg}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  card-certification-dark:
    backgroundColor: "{colors.dark.surface-raised}"
    textColor: "{colors.dark.fg}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  card-featured:
    backgroundColor: "{colors.light.primary-subtle}"
    textColor: "{colors.light.fg}"
    typography: "{typography.h3-featured}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
  card-featured-muted:
    backgroundColor: "{colors.light.primary-subtle}"
    textColor: "{colors.light.fg-muted}"
    typography: "{typography.body}"
  card-featured-accent:
    backgroundColor: "{colors.light.primary-subtle}"
    textColor: "{colors.light.primary}"
  card-featured-dark:
    backgroundColor: "{colors.dark.primary-subtle}"
    textColor: "{colors.dark.fg}"
    typography: "{typography.h3-featured}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
  card-featured-dark-muted:
    backgroundColor: "{colors.dark.primary-subtle}"
    textColor: "{colors.dark.fg-muted}"
    typography: "{typography.body}"
  card-featured-dark-accent:
    backgroundColor: "{colors.dark.primary-subtle}"
    textColor: "{colors.dark.primary}"
  prose-link:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.link}"
  prose-link-visited:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.link-visited}"
  prose-link-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.link}"
  prose-link-visited-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.link-visited}"
  prose-link-item:
    typography: "{typography.item-title}"
  timeline-date:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.fg-muted}"
    typography: "{typography.meta-numeric}"
  timeline-date-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.fg-muted}"
    typography: "{typography.meta-numeric}"
  certification-date:
    backgroundColor: "{colors.light.surface-raised}"
    textColor: "{colors.light.fg-muted}"
    typography: "{typography.meta-numeric}"
  certification-date-dark:
    backgroundColor: "{colors.dark.surface-raised}"
    textColor: "{colors.dark.fg-muted}"
    typography: "{typography.meta-numeric}"
  diagram-mat:
    backgroundColor: "{colors.light.surface-raised}"
    rounded: "{rounded.lg}"
    padding: "{spacing.sm}"
  diagram-mat-dark:
    backgroundColor: "{colors.dark.surface-raised}"
    rounded: "{rounded.lg}"
    padding: "{spacing.sm}"
---

# takedah Portfolio Design System

## Overview

takedah のポートフォリオサイトのデザインの規約です。サイトの UI とスタイルを変えるときは、この文書に従います。実装がこの文書と違うところは、この文書に合わせて実装を直します。規約そのものを変えるときは、先にこの文書を更新します。

色、文字、余白、角丸、動きの値は、先頭の YAML フロントマターにまとめています。本文ではその使い分けと、YAML で表せない境界線、影、フォーカス表示の値を定めます。

### 基盤と考え方

デジタル庁デザインシステム（DADS v2、`@digital-go-jp/tailwind-theme-plugin`）を基盤にし、トークン、コントラストの基準、フォーカス表示、本文リンクの色を維持します。そのうえで、Apple Human Interface Guidelines（HIG）の次の 3 つの考え方を取り入れます。

- Clarity：文字を読みやすくし、操作できる要素とできない要素を見た目で区別します。
- Deference：装飾を控え、経歴、記事、構成図などの内容を目立たせます。
- Depth：背景の明度差、影、半透明の素材を使って、要素の前後関係を示します。

### 読み手

自治体や行政のシステムに関わる人、AWS やネットワークの技術者、勉強会の参加者を想定します。スマートフォン、キーボード、スクリーンリーダー、文字の拡大、ダークモードのどれを使っても、同じ内容を読めるようにします。

### 前提となる制約

サイトは `default-src 'self'` の CSP の下で配信します。フォント、スクリプト、スタイル、画像はすべて同じオリジンから読み込み、HTML にインラインのスクリプトとスタイルを書きません。

## Colors

色は DADS のプリミティブから選び、役割を表す CSS 変数を通して使います。コンポーネントには `bg-surface` や `text-fg-muted` のような役割のクラスを書き、Hex の値や `text-red-900` のようなプリミティブのクラスを直接書きません。

コントラスト比は WCAG 2.2 の相対輝度の式で計算した値です。文字は 4.5:1 以上、操作の識別に使う境界線は 3:1 以上にします。

### ライトモード

| 役割 | CSS 変数 | DADS トークン | Hex | コントラスト比と用途 |
|---|---|---|---|---|
| Base Surface | `--surface` | `--color-white` | `#ffffff` | ページの背景、ボタンの面 |
| Raised / Grouped Surface | `--surface-raised` | `--color-solid-gray-50` | `#f2f2f2` | 読むだけの情報グループの面、ボタンのホバー時の背景 |
| Card Surface | `--surface-card` | `--color-white` | `#ffffff` | Interactive Card の面 |
| Primary Text | `--fg` | `--color-solid-gray-800` | `#333333` | Base 12.63:1、Raised 11.29:1、Primary Subtle 11.22:1 |
| Muted Text | `--fg-muted` | `--color-solid-gray-600` | `#666666` | Base 5.74:1、Raised 5.13:1、Primary Subtle 5.10:1 |
| Interactive Border | `--line` | `--color-solid-gray-500` | `#7f7f7f` | Base 4.00:1、Raised 3.58:1、Primary Subtle 3.55:1 |
| Grouped Border | `--line-grouped` | `--color-solid-gray-200` | `#cccccc` | 通常の情報カードとパネルの輪郭 |
| Featured Border | `--line-featured` | `--color-red-200` | `#ffbbbb` | 注目カードの輪郭とネットワークの装飾 |
| Subtle Separator | `--line-subtle` | `--color-solid-gray-100` | `#e6e6e6` | 操作の識別に使わない区切り線（コントラストの基準の対象外） |
| Primary Accent | `--primary` | `--color-red-900` | `#ce0000` | Base 5.79:1、Raised 5.18:1、Primary Subtle 5.14:1 |
| Primary Hover | `--primary-hover` | `--color-red-1000` | `#a90000` | Base 7.82:1 |
| Primary Subtle Surface | `--primary-subtle` | `--color-red-50` | `#fdeeee` | Featured Card の面 |
| On Primary | `--on-primary` | `--color-white` | `#ffffff` | Primary 5.79:1、Primary Hover 7.82:1 |
| Prose Link | `--link` | `--color-blue-1000` | `#00118f` | Base 14.22:1、Raised 12.70:1 |
| Prose Link Visited | `--link-visited` | `--color-magenta-900` | `#8b008b` | Base 8.50:1、Raised 7.59:1 |

### ダークモード

| 役割 | CSS 変数 | DADS トークン | Hex | コントラスト比と用途 |
|---|---|---|---|---|
| Base Surface | `--surface` | `--color-solid-gray-900` | `#1a1a1a` | ページの背景、ボタンの面 |
| Elevated Surface | `--surface-raised` | `--color-solid-gray-800` | `#333333` | 読むだけの情報グループの面、ボタンのホバー時の背景 |
| Card Surface | `--surface-card` | `--color-solid-gray-800` | `#333333` | Interactive Card の面 |
| Primary Text | `--fg` | `--color-solid-gray-50` | `#f2f2f2` | Base 15.55:1、Elevated 11.29:1、Primary Subtle 12.35:1 |
| Muted Text | `--fg-muted` | `--color-solid-gray-300` | `#b3b3b3` | Base 8.30:1、Elevated 6.03:1、Primary Subtle 6.59:1 |
| Interactive Border | `--line` | `--color-solid-gray-500` | `#7f7f7f` | Base 4.35:1、Elevated 3.16:1、Primary Subtle 3.45:1 |
| Grouped Border | `--line-grouped` | `--color-solid-gray-700` | `#4d4d4d` | 通常の情報カードとパネルの輪郭（`--line-subtle` と共通） |
| Featured Border | `--line-featured` | `--color-solid-gray-700` | `#4d4d4d` | 注目カードの輪郭（`--line-subtle` と共通） |
| Subtle Separator | `--line-subtle` | `--color-solid-gray-700` | `#4d4d4d` | 操作の識別に使わない区切り線（コントラストの基準の対象外） |
| Primary Accent | `--primary` | `--color-red-400` | `#ff7171` | Base 6.51:1、Elevated 4.72:1、Primary Subtle 5.17:1 |
| Primary Hover | `--primary-hover` | `--color-red-300` | `#ff9696` | Base 8.33:1、Elevated 6.05:1 |
| Primary Subtle Surface | `--primary-subtle` | `--color-red-1200` | `#620000` | Featured Card の面 |
| On Primary | `--on-primary` | `--color-solid-gray-900` | `#1a1a1a` | Primary 6.51:1、Primary Hover 8.33:1 |
| Prose Link | `--link` | `--color-blue-300` | `#9db7f9` | Base 8.76:1、Elevated 6.36:1 |
| Prose Link Visited | `--link-visited` | `--color-magenta-300` | `#ff8eff` | Base 8.76:1、Elevated 6.36:1 |

ダークモードの `--fg-muted` には `#b3b3b3` を使います。`#949494` は Elevated Surface の上で 4.17:1 になり、4.5:1 に届きません。

### テーマ共通の色

| 役割 | DADS トークン | Hex | 指定 |
|---|---|---|---|
| フォーカスの外枠 | `--color-black` | `#000000` | `outline: 4px solid`、`outline-offset: 2px` |
| フォーカスの内枠 | `--color-yellow-300` | `#ffd43d` | `box-shadow: 0 0 0 2px` |

### 色の役割

- 赤（`--primary`、`--primary-hover`）は、主要なボタン、見出しの上のアイブロウ、アイコン、タイムラインの点、ホバー時と押下時の強調にだけ使います。広い面を塗ったり、本文の文字色にしたりしません。ライトモードの `--line-featured` も赤系の色ですが、注目カードの輪郭とネットワークの装飾だけに使います。
- 青と紫（`--link`、`--link-visited`）は本文リンク（`.prose-link`）専用です。本文リンクには下線を付け、色だけで区別しません。
- `colors.primary` は基準のキーカラーで、`colors.light.primary` と同じ値です。

### 境界線の使い分け

| 変数 | 使う場所 |
|---|---|
| `--line` | 操作できる要素の輪郭：セカンダリボタン、`ThemeToggle`、Interactive Card（Writing、Projects） |
| `--line-grouped` | Expertise の通常カード、Certifications の全カード、Inset Grouped Panel の外周 |
| `--line-featured` | Expertise の注目カードの外周と、ライトモードで右端に添えるネットワークの装飾 |
| `--line-subtle` | ヘッダーの下線、フッターの上線、セクションの区切り線、Inset Grouped Panel の行の区切り線、「主な記事」の項目の区切り線、Projects のカードのフッターの区切り線、構成図の説明の区切り線、構成図のマット枠、登壇のタイムラインの縦線、Hero のドットの背景、アバターの輪郭 |

- `--line` は、ライトとダークのどちらでも、Base と Raised（Elevated）の両方の背景に対して 3:1 以上になります（WCAG 1.4.11）。`--line-subtle`、`--line-grouped`、`--line-featured` はどれも 3:1 に届かないので、操作できる要素の輪郭には使いません。
- 半透明のヘッダーの中やドットの背景の上のように、背後の見え方が変わる場所に置くボタンには、不透明な背景色を必ず指定します。`--line` の境界線を持つセカンダリボタンと `ThemeToggle` の背景色は `bg-surface`、ホバー時は `bg-surface-raised` です。背後に何があっても、コントロールの内側の背景に対して境界線のコントラストを 3:1 以上に保つためです。

### ダークモードの切り替え

ダークモードは、利用者がダークを選んだとき（`data-theme="dark"`）と、テーマを選んでいない利用者の OS の設定がダークのとき（`prefers-color-scheme: dark`）に使います。どちらの場合も、同じ配色とサーフェスの階層にします。

- サーフェスの色、境界線、カードの影と、注目カードの装飾の表示（`--featured-network-display`）は、CSS 変数で切り替えます。変数の値は `@media (prefers-color-scheme: dark)` の中の `:root:not([data-theme="light"])` と、`:root[data-theme="dark"]` の両方に、同じ内容で書きます。
- `dark:` のクラスは `data-theme="dark"` のときにしか有効になりません。`dark:shadow-none` のように書くと、OS の設定でダークになったときにライト用の影が残ります。サーフェスの色、境界線、影、装飾の表示の切り替えには `dark:` を使いません。

## Typography

書体は同梱した `Noto Sans JP Variable` だけを使います。文字のスタイルは DADS のユーティリティで指定し、`font-size` や `line-height` を個別に書きません。

| トークン | ユーティリティ | 使う場所 |
|---|---|---|
| `display` | `text-dsp-64B-140` | Hero の名前（`md` 以上） |
| `h1` | `text-std-45B-140` | Hero の名前（`md` 未満） |
| `h2` | `text-std-32B-150` | セクションの見出し |
| `h3-featured` | `text-std-28B-150` | Featured Card の見出し |
| `h3` | `text-std-20B-150` | セクションの中の見出し、カードの見出し、Inset Grouped Panel の行の見出し |
| `lead` | `text-std-20N-150` | Hero の紹介文 |
| `brand` | `text-std-18B-160` | ヘッダーのブランドリンク |
| `item-title` | `text-std-17B-170` | 記事と登壇のタイトル、構成図の説明の小見出し |
| `body` | `text-std-16N-170` | 本文、補足、ナビリンク |
| `label` | `text-std-16B-170` | ボタン、アイブロウ、資格の名前 |
| `meta-numeric` | `text-std-16N-170 tabular-nums` | 取得日、登壇日 |

- 文字の大きさは 16px（`1rem`）を下限にします。
- 本文の幅は `max-w-3xl`、Hero の紹介文の幅は `max-w-2xl` までにします。
- 日付には等幅数字（`tabular-nums`）を付け、縦に並んだときに桁をそろえます。
- 文字の大きさと操作要素の寸法は `rem` で指定し、ブラウザの文字サイズの設定に追従させます。独立したコントロールのうち、文字を入れるボタンとリンクには固定の高さを付けず、`min-h-*` を使います。フロントマターの `components` には最小の高さを表す項目がないので、`min-h-11` の指定は本文にだけ書きます。
- 見出しの階層は文書の構造に合わせます。見た目の大きさのために見出しのレベルを飛ばしません。

## Layout

### コンテナと余白

- 内容の幅は `max-w-5xl`、左右の余白は `px-6` にします。
- セクションの上下の余白は `py-16`（`2xl`）、`md` 以上では `py-24`（`3xl`）にします。
- 関係の近い要素は近づけ、別の話題とは離します。見出しと直後の内容の間隔は前の話題との間隔より狭くします。
- 余白は `spacing` の段階から選びます。間の値が要るときは Tailwind の 4px 刻みの値（`py-3`、`mt-12` など）を使い、`p-[13px]` のような任意の値は使いません。4px 刻みの例外はリストの項目のリンクに付ける `py-1.5`（6px）だけです。
- 固定ヘッダーに見出しが隠れないように、`html` の `scroll-padding-top: 5rem` を維持します。

### セクションの区切り線と見出しの配置

- `<main>` の中の各 `Section` の上端に、区切り線（`border-t border-line-subtle`）を引きます。線の幅はコンテナから左右の `px-6` を除いた内側の幅です。Hero には引きません。
- 区切り線とセクションの上下の余白は、共通の `Section` で指定します。各セクションのファイルには書きません。

見出しの配置は次の 2 種類で、`Section` の `layout` で選びます。

| 配置 | `layout` | 使う場所 | 並べ方 |
|---|---|---|---|
| Stack（標準） | `stack` | About 以外のセクション | 見出しの下に、`mt-8` をあけて本文を置く |
| Split | `split` | About | `md` 以上では 12 列のグリッド（`md:gap-12`）にし、左の 4 列に見出しと補足（`meta`）、右の 8 列に本文を置く。`md` 未満では Stack と同じように縦に積む |

- Split は、本文が短い文章だけのセクションに使います。カードや図を並べるセクションには使いません。

### 情報のまとめ方

読むだけの情報は項目の数と文章の長さに合わせて、次のどちらかでまとめます。

| パターン | 向いている内容 | 使う場所 |
|---|---|---|
| Grouped Info Cards（個別のカードのグリッド） | 説明が短く、横に並べて見比べる項目 | Expertise、Certifications |
| Inset Grouped Panel（1 つの角丸のパネルを行に分ける） | 項目の数が奇数で、解説の文章が長い項目 | Architecture の「設計のポイント」 |

- グリッドの列の数は項目の数に合わせて選び、最後の行に空きマスを残しません。

### ヒット領域

HIG が示す iOS と iPadOS の操作サイズ（推奨 44×44pt、最小 28×28pt）を参考に、このサイトの基準を要素の種類ごとに次のとおり定めます。

| 種類 | 対象 | 基準 |
|---|---|---|
| 独立したコントロール | ボタン、`ThemeToggle`、ヘッダーのブランドリンクとナビリンク、Interactive Card | 幅と高さをどちらも 44 CSS px（`2.75rem`）以上にする |
| リストの項目のリンク | 「主な記事」のタイトル、「登壇」のスライドのタイトルとイベント名 | `inline-block` と上下のパディングで高さを広げ、28 CSS px を十分に上回るようにする |
| 段落の中のリンク | 本文の文中の `.prose-link` | `inline` のまま使い、行の高さを変えない |

- 独立したコントロールは、`inline-flex` か `flex` に `min-h-11` と `min-w-11`（アイコンだけなら `size-11`）を付けて領域を確保します。`2.75rem` は、ブラウザの標準の文字サイズ（16px）で 44px になる値です。押下中もこの領域を縮めません。隣のコントロールとの間は `md`（16px）以上あけます。
- リストの項目のリンクには `inline-block` と `py-1.5`〜`py-2` を付けます。`inline` のままでは `min-h-*` が効かず、`inline-flex` にすると長い日本語のタイトルの折り返しや下線が崩れるためです。ブロック要素の中でリンクの領域を広げる方法でも構いません。スライドのタイトルとイベント名のように別のリンクが上下に並ぶときは、領域の間を `sm`（8px）以上あけます。
- 段落の中のリンクは行の高さ（`line-height: 1.7`、16px の文字で 27.2px）を保つために領域を広げません。代わりに、色と下線で見分けられるようにし、1 つの文にリンクを密集させません。

### 画面幅への対応

- Split の見出し、Expertise のカード、バッジ付きの資格のカード、「登壇」の年表、構成図の説明、Inset Grouped Panel の行は、`md` 以上で横に並べ、`md` 未満では縦に積みます。
- ページ内ナビは `lg` 以上で横に並べて表示し、`lg` 未満では表示しません。`lg` 未満のヘッダーにはブランドリンクと `ThemeToggle` だけを置きます。
- スマートフォンの幅で、ページ全体が横にはみ出さないようにします。幅の広い構成図はコンテナの中だけで横にスクロールさせます。

## Elevation & Depth

### 階層

| 段階 | 要素 | ライトモード | ダークモード |
|---|---|---|---|
| 0 | Base Surface（ページ） | `#ffffff` | `#1a1a1a` |
| 1 | Grouped Surface（通常の情報カードとパネル） | `#f2f2f2` ＋ `--line-grouped`、影なし | `#333333` ＋ `--line-grouped`、影なし |
| 1 | Featured Card（注目カード） | `#fdeeee` ＋ `--line-featured`、影なし | `#620000` ＋ `--line-featured`、影なし |
| 2 | Interactive Card（押せるカード） | `#ffffff` ＋ `--line` ＋ 影 | `#333333` ＋ `--line`、影なし |
| 3 | 固定ヘッダー | 半透明の `--surface` ＋ ブラー ＋ `--line-subtle` | 同じ |
| 4 | フォーカス表示 | 黒の外枠 ＋ 黄色の内枠 | 同じ |

- ライトモードでは、白い面と控えめな影で押せるカードを手前に見せます。
- ダークモードでは黒い影が見えにくいので、影は使わず、Base（`#1a1a1a`）と Elevated（`#333333`）の明度差で手前と奥を表します。
- 影は Interactive Card だけに付け、読むだけのグループには付けません。例外は Hero のアバターで、影を付けるときはカードの影と同じ CSS 変数を使います。

### カードの影

カードの影は面の色と同じように CSS 変数で切り替えます。

| CSS 変数 | ライトモード | ダークモード |
|---|---|---|
| `--card-shadow` | `var(--shadow-1)` | `0 0 #0000` |
| `--card-shadow-hover` | `var(--shadow-2)` | `0 0 #0000` |

ダークモードの値は `none` にしません。この変数は Tailwind CSS v4 の影のユーティリティを通して、複数の影を並べた `box-shadow` の値に入ります。`box-shadow: none` は単独なら有効ですが、影の並びに `none` が混ざると宣言全体が無効になります。

### フォーカス表示

> フォーカス表示は通常時・ホバー時の影より優先する。影を持つリンクカードでも黒の外枠と黄色の内枠を両方維持する。

黄色の内枠は `box-shadow` で描きます。`@layer base` に書いた `:focus-visible` の `box-shadow` は、`shadow-1` のように `box-shadow` を出力する `@layer utilities` のクラスで上書きされるので、フォーカス表示はこれらのクラスより優先される場所で定義します。ダークモードでは黒の外枠が背景と見分けにくいので、黄色の内枠が消えるとフォーカスの位置が分からなくなります。

### 素材

- 固定ヘッダーは、半透明のサーフェス（`bg-surface/90`）、背景のブラー（`backdrop-blur`）、`--line-subtle` の下線で作ります。スクロールした内容が透けて見えるので、ページの中の位置が分かります。
- 半透明とブラーは固定ヘッダーだけに使います。

### 白い背景の構成図

`architecture.svg` は白い背景を前提にした図です。ダークモードで白い領域だけが浮いて見えないように、外側のコンテナ（`--surface-raised` の面と `--line-subtle` の枠）で包み、周りとの輝度の差を和らげます。図の色は反転しません。

## Shapes

| トークン | クラス | 使う場所 |
|---|---|---|
| `sm`（8px） | `rounded-8` | ボタン、`ThemeToggle`、構成図の内側の白い面 |
| `md`（12px） | `rounded-12` | 資格のカード |
| `lg`（16px） | `rounded-16` | Interactive Card、Grouped Info Card、Featured Card、Inset Grouped Panel、構成図の外側のマット |
| `full` | `rounded-full` | アバター、タイムラインの点 |

- 角丸の要素を入れ子にするときは、内側の角丸を「外側の角丸 − 余白」に合わせ、角の中心をそろえます。構成図では、外側が 16px、余白が 8px なので、内側は 8px です。
- 余白が外側の角丸以上のときは、内側の角丸を個別に決めて構いません。
- 同じ種類の要素には同じ角丸を使います。

## Motion & Micro-interaction

| トークン | 値 | 使う場所 |
|---|---|---|
| `press` | `100ms`、`ease-out` | 押下（`:active`）時の変化 |
| `hover` | `150ms`、`cubic-bezier(0.2, 0, 0, 1)` | ホバー時の色、境界線、影の変化 |
| `reveal` | `500ms`、`ease-out` | セクションがスクロールで現れる動き |

- ホバーでは、色、境界線、影だけを変えます。カードの位置と大きさは変えません。
- ボタンの押下では、面をホバー時と同じ色にし、内側のアイコンとラベルだけを `scale(0.95)` まで縮めます。ボタン全体を縮めるとヒット領域も縮み、44px を下回ることがあるためです。
- Interactive Card の押下では、大きさを変えずに、境界線と見出しを `--primary-hover` に、影を `--card-shadow` に変えます。ホバーが使えないタッチの端末でも、影を使わないダークモードでも、色の変化で押したことが分かるようにするためです。
- セクションは、不透明度を 0 から 1 に、位置を 24px 下から元の位置に変えて、1 回だけ表示します。Hero には付けません。
- ホバーでしか分からない情報を置きません。タッチの端末ではホバーが使えないためです。

`prefers-reduced-motion: reduce` のときは、次の規則を必ず守ります。

- スクロールで現れる動き、移動、拡大と縮小をすべて無効にします。
- 内容は最初から `opacity: 1` で表示します。
- ページ内リンクのスムーズスクロールを使いません。
- 色と境界線の短い変化は残して構いません。

## Voice & Content Strategy

- 「です・ます」調で、事実を簡潔に書きます。
- 担当したこと、作ったもの、発表したことを具体的に書きます。「圧倒的」「最先端」のような誇張や、根拠のない評価は書きません。
- セクションの見出しは、英語のアイブロウと日本語の `h2` の組にします（例：「Expertise」と「専門分野」）。
- 資格、サービス、イベントの名前は正式な表記にします。
- 日付は `YYYY-MM-DD` で書き、`<time dateTime>` で囲みます。
- リンクとボタンの文言は、行き先か動作が分かるものにします。「こちら」だけのリンクは作りません。
- 個人の見解であることの免責表記はフッターに 1 か所だけ置き、各セクションでは繰り返しません。

## Components

フロントマターの `components` の `backgroundColor` を要素の背景に塗るのは、ページ、ボタン、カード、Inset Grouped Panel、構成図のマットだけです。ブランドリンク、ナビリンク、見出し、アイブロウ、紹介文、本文リンク、日付のような文字だけの要素では、`backgroundColor` は文字が載る面の色を表し、コントラストの確認に使います。文字だけの要素には背景色を付けません。

### Header / Navigation

- 高さ 64px（`h-16`）の固定ヘッダーにし、`bg-surface/90`、`backdrop-blur`、`border-line-subtle` の下線を使います。
- ブランドリンクとナビリンクは、`inline-flex items-center` と `min-h-11` で高さを 44px 以上にします。幅が 44px に届かないリンクには `min-w-11` も付けます。
- ナビリンクの色は、通常時は `--fg-muted`、ホバー時は `--primary` です。
- ブランドリンクとナビリンクには背景色を付けず、ヘッダーの半透明の面をそのまま見せます。

### Hero と CTA ボタン

- プライマリボタンは Hero に 1 つだけ置きます。面は `--primary`、文字は `--on-primary`、ホバー時の面は `--primary-hover` です。
- セカンダリボタンは、不透明な `bg-surface` の面、`--line` の境界線、`--fg` の文字で作り、ホバー時の面を `bg-surface-raised` にします。ドットの背景の上でも、面の指定を省きません。
- ボタンの余白は上下 12px、左右 24px（`px-6 py-3`）、角丸は `rounded-8` です。Architecture の「GitHub でコードを見る」もセカンダリボタンです。
- ドットの背景は装飾なので `--line-subtle` で描き、`aria-hidden` を付けます。

### ThemeToggle

- `size-11` のアイコンボタンにし、`--line` の境界線と `rounded-8` を使います。
- 半透明のヘッダーの中に置くので、不透明な `bg-surface` を必ず指定し、ホバー時は `bg-surface-raised` にします。
- 押下時は内側のアイコンだけを縮め、`size-11` の領域は変えません。
- `aria-label` には押したあとの状態（「ダークモードに切り替える」など）を書きます。

### Interactive Cards（Writing、Projects）

- カード全体を 1 つのリンクにし、カードの中に別のリンクやボタンを置きません。
- 面は `--surface-card`、境界線は `--line`、影は `--card-shadow`、角丸は `rounded-16`、余白は `p-6` です。
- ホバー時は、境界線と見出しを `--primary` に、影を `--card-shadow-hover` に変えます。
- 押下時は、境界線と見出しを `--primary-hover` に、影を `--card-shadow` に変えます。
- フォーカス時は、影の有無にかかわらず、黒の外枠と黄色の内枠を両方表示します。
- 外部サイトへ移動することを `ExternalLink` のアイコンで示します。アイコンには `shrink-0` を付け、タイトルが長くても縮まないようにします。
- Projects のカードの下部には言語名とフォーク元を並べるフッターの行を置きます。`mt-6 border-t border-line-subtle pt-4` で本文と区切り、言語名の文字色は `--fg`、フォーク元は `--fg-muted` にします。

### Grouped Info Cards（Expertise、Certifications）

- 通常のカードは面を `--surface-raised`、輪郭を `--line-grouped` にします。注目カードを含めて影とホバーの変化を付けず、カーソルの形も変えません。
- 角丸は `rounded-16`、資格のカードだけ `rounded-12` にします。
- Expertise は `md` 以上で 2 列のグリッドにします。上段に注目カードを全幅（`md:col-span-2`）で 1 枚、下段に通常のカード 4 枚を 2 列 × 2 行で並べます。
- Expertise の通常カードは、`size-6` のアイコンと見出しを `gap-3` で横に並べ、見出しの下に `mt-4` をあけて説明を置きます。
- Expertise の注目カード（Featured Card）は、面を `--primary-subtle`、輪郭を `--line-featured`、余白を `p-8`、見出しを `text-std-28B-150` にします。1 つのグループに 1 枚だけ使います。`md` 以上では、左に `size-10` のアイコン、右に見出しと説明を置きます。
- ライトモードの `md` 以上では、注目カードの右端に幅の 2 割ほどを使って、細い線と点でネットワークを描きます。本文と重ねず、装飾には `aria-hidden` を付け、動かしません。`md` 未満とダークモードでは装飾を非表示にし、その分の幅を本文に使います。
- Certifications は、グループの中にバッジ画像があるかどうかで並べ方を変えます。
  - バッジなし：`sm` 以上で 2 列にし、左にアイコン、右に資格の名前を置きます。
  - バッジ付き：`md` 以上で 3 列にし、上から 64×64px のバッジ画像、資格の名前、取得日の順に積みます。取得日はカードの下端にそろえます（`md:mt-auto`）。`md` 未満では 1 列にし、左にバッジ画像、右に資格の名前と取得日を置きます。
  - 資格の名前と取得日には `wrap-anywhere` を付け、文字を拡大しても長い英単語がカードからはみ出さないようにします。
- 取得日は文字色を `--fg-muted` にし、`tabular-nums` を付けます。日付だけに別の背景色は付けません。

### Inset Grouped Panel（Architecture の設計のポイント）

- 1 つの `<ul>` をパネルにし、`rounded-16 border border-line-grouped bg-surface-raised` を付けます。影とホバーの変化は付けません。
- 行の間は `divide-y divide-line-subtle` の線で区切ります。行ごとに面、輪郭、角丸を付けません。
- 各行の余白は `p-6` です。`md` 以上では 12 列のグリッド（`md:gap-8`）にし、左の 4 列にアイコンと見出し、右の 8 列に解説を置きます。`md` 未満では、見出しの下に解説を置きます。

### Prose Links と Timeline

- 本文リンクは、未訪問を `--link`、訪問済みを `--link-visited` にし、どちらにも下線を付けます。
- 「主な記事」と「登壇」のリンクは `inline-block` と `py-1.5`〜`py-2` で領域を広げ、複数行の折り返しと下線を保ちます。
- 「主な記事」の項目の間は `divide-y divide-line-subtle` の線で区切り、線の上下に同じ余白をあけます。要約の幅は `max-w-3xl` までにします。
- 「登壇」は `md` 以上で年表の形にし、左に日付の列（`md:w-32`）、中央に縦線と点の軸、右にスライドのタイトルとイベント名を置きます。`md` 未満では軸を左端に置き、日付、タイトル、イベント名の順に縦に積みます。
- 軸の縦線と点は、同じ幅の枠の中央に置いてそろえます。位置の調整に任意の値と `transform` は使いません。
- 登壇のスライドのタイトルとイベント名の間は、領域どうしが密着しないように 8px 以上あけます。
- タイムラインの縦線は `--line-subtle`、点は `--primary` です。どちらも装飾なので `aria-hidden` を付けます。
- 登壇日には `tabular-nums` を付けます。

### Architecture Diagram Container

- 外側のマットは `--surface-raised` の面、`--line-subtle` の枠、`rounded-16`、`p-2` で作り、内側に `rounded-8` の白い面を置いて SVG を表示します。影は付けません。
- 横にスクロールする領域には、`tabIndex={0}`、`role="region"`、横にスクロールできることを伝える `aria-label` を付けます。
- 図の内容は図の下の「構成図の説明」でも、文章で説明します。

### 構成図の説明

- 流れごとにブロックを分け、`md` 以上で 3 列に並べます。各ブロックの上端に `border-t border-line-subtle pt-4` の線を引きます。すぐ下の Inset Grouped Panel と面が続いて見えないように、背景は塗りません。
- 手順が 2 つ以上ある流れは番号付きリスト（`<ol>`）で書きます。1 文だけの流れには番号を付けず、段落（`<p>`）で書きます。

## Do's and Don'ts

### Do

- 通常時のボタンと押せるカードには `--line` の境界線か `--primary` の面を使います。読むだけのカードとパネルには `--surface-raised` と `--line-grouped` を、注目カードには `--primary-subtle` と `--line-featured` を使います。
- 半透明の面や模様の上に置くボタンには、不透明な背景色を指定します。
- 影を持つ要素でも、フォーカス時に黒の外枠と黄色の内枠が両方見えることを確かめます。
- ダークモードの配色や影を変えたら、手動で選んだ場合と OS の設定に従う場合の両方で、同じ見た目になることを確かめます。
- 新しい文字色と背景色の組は、4.5:1 以上になることを確かめてから、フロントマターの `components` に追加します。
- ヒット領域は、独立したコントロール、リストの項目のリンク、段落の中のリンクの 3 種類に分けて決めます。
- 日付に `tabular-nums` を付けます。
- グリッドの列の数を項目の数に合わせます。項目の数が奇数で解説が長いときは、Inset Grouped Panel を使います。

### Don't

- サーフェスの色、境界線、影、装飾の表示の切り替えに `dark:` のクラスを使いません。
- 読むだけのカードとパネルに、影、ホバーの変化、`--line` の境界線を付けません。
- グリッドの最後の行に空きマスを残しません。
- 項目が 1 つだけの番号付きリストを作りません。
- `:focus-visible` の枠を消したり、色や太さをテーマごとに変えたりしません。
- 長いタイトルのリンクを `inline-flex` にしません。
- 本文リンク以外に青と紫を使いません。
- 動きを減らす設定のときに、移動、拡大と縮小、スクロールで現れる動きを残しません。
- `lg` 未満にページ内ナビを表示しません。
- `index.html` にインラインのスクリプトやスタイルを書きません。外部の CDN からフォント、スクリプト、スタイルを読み込みません。

### テストで確かめている不変条件

`web/e2e/` の Playwright のテストは本番と同じ CSP の下で次のことを確かめています。デザインを変えても、この条件を保ちます。

- ダークモードの `body` の背景色が `rgb(26, 26, 26)` である。
- ライトモードでは注目カードと通常の情報カードの輪郭を色で区別し、ダークモードでは OS 設定でも手動でも同じグレーにそろえる。パネルの外周と行の区切り線は別々に確認する。
- 専門分野のネットワークの装飾はライトモードの `md` 以上で本文の右に表示し、本文と重ならず、カードの右端、上端、下端まで届く。
- キーボードでフォーカスした `ThemeToggle` のアウトラインが `4px` の `solid` である。
- `reducedMotion: 'reduce'` のとき、`#architecture > div` の `opacity` が最初から `1` である。
- デスクトップの幅で、About の見出しと本文、登壇の日付とタイトル、設計のポイントの見出しと解説が横に並び、Expertise と Certifications のグリッドに空きマスがない。
- スマートフォンの幅で、About の見出しと本文、登壇の日付とタイトル、設計のポイントの見出しと解説が重ならずに縦に並ぶ。
- 画面の幅が 320px で文字の大きさが 1.5 倍のとき、資格のカードから文字がはみ出さない。
- スマートフォンの幅で、ページ内ナビのリンクが表示されず、ページが横にはみ出さない。
- CSP の違反、コンソールのエラー、読み込みの失敗が 1 件もない。
