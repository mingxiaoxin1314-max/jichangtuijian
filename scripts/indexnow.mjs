/**
 * Bing IndexNow 批量推送脚本
 * 用法：
 *   1. 在 https://www.bing.com/indexnow 生成你的 API Key
 *   2. 将 <key>.txt 放到 public/ 目录并部署上线
 *   3. 运行：INDEXNOW_KEY=你的key node scripts/indexnow.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const host = 'mingxiaoxin1314-max.github.io';
const key = process.env.INDEXNOW_KEY;

if (!key) {
  console.error('请先设置环境变量 INDEXNOW_KEY，例如：$env:INDEXNOW_KEY="your-key"; node scripts/indexnow.mjs');
  process.exit(1);
}

const sitemapPath = path.resolve('dist/sitemap-0.xml');
if (!fs.existsSync(sitemapPath)) {
  console.error('未找到 dist/sitemap-0.xml，请先运行 npm run build');
  process.exit(1);
}

const xml = fs.readFileSync(sitemapPath, 'utf-8');
const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

console.log(`准备向 IndexNow 推送 ${urlList.length} 个 URL...`);

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host,
    key,
    keyLocation: `https://${host}/jichangtuijian/${key}.txt`,
    urlList,
  }),
});

console.log('IndexNow 响应状态:', response.status, await response.text());

