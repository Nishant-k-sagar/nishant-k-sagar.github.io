import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import opentype, { type Font } from 'opentype.js';

export interface OgCardFonts {
  serifBold: Buffer;
  serifBoldItalic: Buffer;
  sansMedium: Buffer;
  sansSemiBold: Buffer;
  mono: Buffer;
}

export interface OgCardInput {
  title: string;
  tags: string[];
  fonts: OgCardFonts;
}

const WIDTH = 1200;
const HEIGHT = 630;
const CONTENT_WIDTH = 1023;
const MAX_TITLE_HEIGHT = 300;
const TITLE_LINE_HEIGHT = 1.08;
const TITLE_SIZES = { max: 96, min: 34, fallback: 32 };
const DOMAIN = 'nishant-k-sagar.github.io';
const DOMAIN_FONT_SIZE = 21;
const TAG_FONT_SIZE = 18;
const TAG_GAP = 12;

const COLORS = {
  bg: '#ecfdf5',
  accent: '#0d9488',
  accentText: '#0f766e',
  text: '#181513',
  pillBg: '#dcf5ee',
  pillBorder: '#bae6dd',
};

interface CardNode {
  type: string;
  props: {
    style?: Record<string, string | number>;
    children?: CardNode | string | CardNode[];
  };
}

type TitleLayout = { size: number; lines: number };

function toArrayBuffer(buffer: Buffer): ArrayBuffer {
  return buffer.buffer.slice(
    buffer.byteOffset,
    buffer.byteOffset + buffer.byteLength,
  ) as ArrayBuffer;
}

function wrapTitle(font: Font, title: string, size: number) {
  const words = title.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';
  let overflow = false;

  for (const word of words) {
    if (font.getAdvanceWidth(word, size) > CONTENT_WIDTH) overflow = true;
    const candidate = current ? `${current} ${word}` : word;
    if (font.getAdvanceWidth(candidate, size) <= CONTENT_WIDTH) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);

  return { lines, overflow };
}

// A single short word stranded on its own last line (e.g. "Works") looks broken;
// keep shrinking while a larger valid option exists.
function hasTinyOrphan(font: Font, lines: string[], size: number) {
  if (lines.length < 2) return false;
  const last = lines[lines.length - 1];
  if (last.split(/\s+/).length !== 1) return false;
  return font.getAdvanceWidth(last, size) < CONTENT_WIDTH * 0.35;
}

function pickTitleLayout(font: Font, title: string): TitleLayout {
  let fallback: TitleLayout | null = null;

  for (let size = TITLE_SIZES.max; size >= TITLE_SIZES.min; size -= 2) {
    const { lines, overflow } = wrapTitle(font, title, size);
    if (overflow) continue;
    if (lines.length > 4) continue;
    if (lines.length * size * TITLE_LINE_HEIGHT > MAX_TITLE_HEIGHT) continue;

    const layout = { size, lines: lines.length };
    if (!fallback) fallback = layout;
    if (!hasTinyOrphan(font, lines, size)) return layout;
  }

  if (fallback) return fallback;

  const { lines } = wrapTitle(font, title, TITLE_SIZES.fallback);
  return { size: TITLE_SIZES.fallback, lines: lines.length };
}

function fitTags(tags: string[], sans: Font, mono: Font) {
  const domainWidth = mono.getAdvanceWidth(DOMAIN, DOMAIN_FONT_SIZE);
  const available = CONTENT_WIDTH - domainWidth - 28;
  const shown: string[] = [];
  let used = 0;

  for (const tag of tags) {
    // 16px horizontal padding on each side plus 1px border on each side.
    const width = sans.getAdvanceWidth(tag, TAG_FONT_SIZE) + 34;
    const needed = shown.length ? width + TAG_GAP : width;
    if (used + needed > available) break;
    shown.push(tag);
    used += needed;
  }

  return shown;
}

function buildCard(input: OgCardInput, sans: Font, mono: Font, literata: Font): CardNode {
  const title = pickTitleLayout(literata, input.title);
  const tags = fitTags(input.tags, sans, mono);

  const pills: CardNode[] = tags.map((tag) => ({
    type: 'div',
    props: {
      style: {
        display: 'flex',
        alignItems: 'center',
        borderRadius: 9999,
        border: `1px solid ${COLORS.pillBorder}`,
        backgroundColor: COLORS.pillBg,
        padding: '8px 16px',
        fontSize: TAG_FONT_SIZE,
        fontWeight: 500,
        lineHeight: 1.1,
        color: COLORS.accentText,
      },
      children: tag,
    },
  }));

  const domain: CardNode = {
    type: 'div',
    props: {
      style: {
        fontFamily: 'JetBrains Mono',
        fontSize: DOMAIN_FONT_SIZE,
        color: COLORS.accentText,
        whiteSpace: 'nowrap',
      },
      children: DOMAIN,
    },
  };

  const footerChildren: CardNode[] = [
    { type: 'div', props: { style: { display: 'flex', gap: TAG_GAP }, children: pills } },
    domain,
  ];

  return {
    type: 'div',
    props: {
      style: {
        width: WIDTH,
        height: HEIGHT,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: COLORS.bg,
        position: 'relative',
        fontFamily: 'Inter',
      },
      children: [
        {
          type: 'div',
          props: {
            style: {
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: 12,
              backgroundColor: COLORS.accent,
            },
          },
        },
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '56px 87px 0 88px',
            },
            children: [
              {
                type: 'div',
                props: {
                  style: { display: 'flex', alignItems: 'center', gap: 22 },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          width: 64,
                          height: 64,
                          borderRadius: 14,
                          backgroundColor: COLORS.accent,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#ffffff',
                          fontFamily: 'Literata',
                          fontWeight: 700,
                          fontStyle: 'italic',
                          fontSize: 36,
                        },
                        children: '/n',
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: { fontSize: 25, fontWeight: 600, color: COLORS.text },
                        children: 'Nishant Kumar Sagar',
                      },
                    },
                  ],
                },
              },
              {
                type: 'div',
                props: {
                  style: {
                    fontSize: 15,
                    fontWeight: 600,
                    color: COLORS.accentText,
                    letterSpacing: 3.5,
                  },
                  children: 'BLOG',
                },
              },
            ],
          },
        },
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              alignItems: 'center',
              flexGrow: 1,
              padding: '0 87px 110px 88px',
            },
            children: {
              type: 'div',
              props: {
                style: {
                  display: 'flex',
                  fontFamily: 'Literata',
                  fontWeight: 700,
                  fontSize: title.size,
                  lineHeight: TITLE_LINE_HEIGHT,
                  color: COLORS.text,
                  maxHeight: MAX_TITLE_HEIGHT,
                  overflow: 'hidden',
                },
                children: input.title,
              },
            },
          },
        },
        {
          type: 'div',
          props: {
            style: {
              position: 'absolute',
              left: 88,
              right: 87,
              bottom: 56,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 28,
            },
            children: footerChildren,
          },
        },
      ],
    },
  };
}

function makeFontOptions(fonts: OgCardFonts) {
  return [
    { name: 'Literata', data: fonts.serifBold, weight: 700 as const, style: 'normal' as const },
    { name: 'Literata', data: fonts.serifBoldItalic, weight: 700 as const, style: 'italic' as const },
    { name: 'Inter', data: fonts.sansMedium, weight: 500 as const, style: 'normal' as const },
    { name: 'Inter', data: fonts.sansSemiBold, weight: 600 as const, style: 'normal' as const },
    { name: 'JetBrains Mono', data: fonts.mono, weight: 400 as const, style: 'normal' as const },
  ];
}

/** Render the 1200x630 Open Graph card PNG for a blog post. Pure build-time helper. */
export async function renderOgCard(input: OgCardInput): Promise<Buffer> {
  const literata = opentype.parse(toArrayBuffer(input.fonts.serifBold));
  const sans = opentype.parse(toArrayBuffer(input.fonts.sansMedium));
  const mono = opentype.parse(toArrayBuffer(input.fonts.mono));

  const card = buildCard(input, sans, mono, literata);
  const svg = await satori(card as unknown as Parameters<typeof satori>[0], {
    width: WIDTH,
    height: HEIGHT,
    fonts: makeFontOptions(input.fonts),
  });
  const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: WIDTH } });
  return resvg.render().asPng();
}
