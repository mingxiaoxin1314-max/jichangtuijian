/**
 * Bing IndexNow 批量推送脚本
 * 用法：
 *   本地构建后推送：node scripts/indexnow.mjs
 *   拉取线上 Sitemap 推送：USE_LIVE_SITEMAP=1 node scripts/indexnow.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const host = 'mingxiaoxin1314-max.github.io';
const key = process.env.INDEXNOW_KEY || 'ea9648896ddd4d5781aa68375c52ba84';
const baseUrl = `https://${host}/jichangtuijian`;

let xml = '';
if (process.env.USE_LIVE_SITEMAP === '1') {
  const res = await fetch(`${baseUrl}/sitemap-0.xml`);
  if (!res.ok) {
    console.error('拉取线上 sitemap-0.xml 失败:', res.status);
    process.exit(1);
  }
  xml = await res.text();
} else {
  const sitemapPath = path.resolve('dist/sitemap-0.xml');
  if (!fs.existsSync(sitemapPath)) {
    console.error('未找到 dist/sitemap-0.xml，请先运行 npm run build');
    process.exit(1);
  }
  xml = fs.readFileSync(sitemapPath, 'utf-8');
}

const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
console.log(`准备向 IndexNow 推送 ${urlList.length} 个 URL...`);

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host,
    key,
    keyLocation: `${baseUrl}/${key}.txt`,
    urlList,
  }),
});

const text = await response.text();
console.log('IndexNow 响应状态:', response.status, text || '(Accepted)');
if (response.status >= 400) {
  process.exit(1);
}
