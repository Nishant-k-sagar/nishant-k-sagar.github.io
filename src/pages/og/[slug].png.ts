import { readFileSync } from 'node:fs';
import path from 'node:path';
import { getCollection } from 'astro:content';
import { renderOgCard, type OgCardFonts } from '../../utils/og-card';

interface OgRouteProps {
  title: string;
  tags: string[];
}

function readFont(pkg: string, file: string): Buffer {
  return readFileSync(
    path.join(process.cwd(), 'node_modules', '@fontsource', pkg, 'files', file),
  );
}

function loadFonts(): OgCardFonts {
  return {
    serifBold: readFont('literata', 'literata-latin-700-normal.woff'),
    serifBoldItalic: readFont('literata', 'literata-latin-700-italic.woff'),
    sansMedium: readFont('inter', 'inter-latin-500-normal.woff'),
    sansSemiBold: readFont('inter', 'inter-latin-600-normal.woff'),
    mono: readFont('jetbrains-mono', 'jetbrains-mono-latin-400-normal.woff'),
  };
}

// Build-time card for posts that do not ship a hand-made cover image.
// A cover in frontmatter still wins; this route only exists for the rest.
export async function getStaticPaths() {
  const posts = await getCollection('blog', ({ data }) => data.status !== 'draft' && !data.cover);
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { title: post.data.title, tags: post.data.tags } satisfies OgRouteProps,
  }));
}

export async function GET({ props }: { props: OgRouteProps }) {
  const title = props.title;
  const tags = props.tags;
  const png = await renderOgCard({
    title,
    tags,
    fonts: loadFonts(),
  });

  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
    },
  });
}
