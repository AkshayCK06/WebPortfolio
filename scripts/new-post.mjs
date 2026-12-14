// Usage: npm run new-post -- "My post title"
// Creates src/content/blog/<slug>.md as a draft.
import fs from 'node:fs';
import path from 'node:path';

const title = process.argv.slice(2).join(' ').trim();
if (!title) {
  console.error('Usage: npm run new-post -- "My post title"');
  process.exit(1);
}

const slug = title
  .toLowerCase()
  .normalize('NFKD')
  .replace(/[̀-ͯ]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');
const file = path.join('src/content/blog', `${slug}.md`);

if (fs.existsSync(file)) {
  console.error(`Already exists: ${file}`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  file,
  `---
title: ${JSON.stringify(title)}
description: "One or two sentences. This is the preview text on LinkedIn and on the blog list."
pubDate: ${today}
tags: []
category: Learning   # Project | Learning | Notes
# series:            # optional: group posts into a numbered series
#   name: "Series name"
#   part: 1
draft: true
---

Start writing here. Markdown works: ## headings, **bold**, [links](https://example.com), lists, \`code\`, and images.
`,
);
console.log(`Created ${file}`);
console.log('Run "npm run dev" to preview it. Set draft: false when it is ready to publish.');
