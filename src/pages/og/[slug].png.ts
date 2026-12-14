// Builds the 1200x630 preview images LinkedIn (and others) show when a link is shared.
// One per blog post, plus one for the home page and one for the blog index.
import fs from 'node:fs/promises';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import type { APIContext, GetStaticPaths } from 'astro';
import { getPosts, formatDate } from '../../lib/posts';
import { profile } from '../../data/site';

type Card = { kicker: string; title: string; footer: string };

export const getStaticPaths = (async () => {
  const posts = await getPosts();
  return [
    {
      params: { slug: 'home' },
      props: { kicker: profile.status, title: profile.tagline, footer: `${profile.role} · ${profile.location}` },
    },
    {
      params: { slug: 'blog' },
      props: { kicker: 'Writing', title: 'Notes on backend, data and embedded AI', footer: profile.name },
    },
    ...posts.map((p) => ({
      params: { slug: p.id },
      props: {
        kicker: [formatDate(p.data.pubDate), ...p.data.tags.slice(0, 2)].join('  ·  '),
        title: p.data.title,
        footer: profile.name,
      },
    })),
  ];
}) satisfies GetStaticPaths;

const fontDir = path.resolve('node_modules/@fontsource');
const fonts = Promise.all([
  fs.readFile(path.join(fontDir, 'instrument-serif/files/instrument-serif-latin-400-normal.woff')),
  fs.readFile(path.join(fontDir, 'inter/files/inter-latin-400-normal.woff')),
  fs.readFile(path.join(fontDir, 'inter/files/inter-latin-600-normal.woff')),
]);

const h = (type: string, style: Record<string, unknown>, children?: unknown) => ({
  type,
  props: { style, children },
});

export async function GET({ props }: APIContext) {
  const { kicker, title, footer } = props as Card;
  const [serif, inter, interBold] = await fonts;
  const titleSize = title.length > 70 ? 64 : title.length > 40 ? 76 : 88;

  const tree = h(
    'div',
    {
      position: 'relative',
      boxSizing: 'border-box',
      width: 1200,
      height: 630,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      paddingTop: 72,
      paddingBottom: 84,
      paddingLeft: 80,
      paddingRight: 80,
      background: '#f6f4ef',
      color: '#16140f',
      fontFamily: 'Inter',
    },
    [
      h('div', { position: 'absolute', left: 0, bottom: 0, width: 1200, height: 18, background: '#d9481f' }),
      h('div', { display: 'flex', fontSize: 26, color: '#6b675e', letterSpacing: 1 }, kicker),
      h(
        'div',
        {
          display: 'flex',
          flexWrap: 'wrap',
          width: 1040,
          fontFamily: 'Instrument Serif',
          fontSize: titleSize,
          lineHeight: 1.05,
          letterSpacing: -1,
        },
        title,
      ),
      h('div', { display: 'flex', flexDirection: 'row', alignItems: 'center', marginBottom: 12 }, [
        h(
          'div',
          {
            display: 'flex',
            width: 64,
            height: 64,
            borderRadius: 16,
            background: '#16140f',
            color: '#f6f4ef',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Instrument Serif',
            fontSize: 34,
            marginRight: 20,
          },
          profile.initials,
        ),
        h('div', { display: 'flex', fontSize: 28, fontWeight: 600 }, footer),
      ]),
    ],
  );

  const svg = await satori(tree as any, {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Instrument Serif', data: serif, weight: 400, style: 'normal' },
      { name: 'Inter', data: inter, weight: 400, style: 'normal' },
      { name: 'Inter', data: interBold, weight: 600, style: 'normal' },
    ],
  });
  const png = new Resvg(svg).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}
