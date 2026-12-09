// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import pagefind from 'astro-pagefind';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://min-note.com',
	base: '/',
	// pagefind は build 完了後に dist を全文検索インデックス化する
	// （CI の `astro build` だけで動くのでワークフロー変更は不要）
	// public/ に置いた独立ページはサイトマップに自動では載らないので明示する
	integrations: [mdx(), sitemap({ customPages: ['https://min-note.com/tools/orbit/'] }), pagefind()],
});
