import { test } from 'bun:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  STORE_LOCALE_COPY,
  buildStoreLocaleMessages,
  checkStoreDescriptionSafety,
  sanitizeStoreManifest,
} from '../build/store-pack.mjs';

const root = path.resolve(import.meta.dir, '..');

test('store: Edge 包中英文描述均不含 Chrome 等竞品词，各自适配语言且 <=132 字符', () => {
  for (const locale of ['zh_CN', 'en_US']) {
    const msg = buildStoreLocaleMessages('edge', locale);
    assert.ok(msg.extDesc.message.length > 10);
    assert.ok(checkStoreDescriptionSafety('edge', msg.extDesc.message).ok, msg.extDesc.message);
    assert.ok(msg.extDesc.message.includes('Microsoft Edge'));
    assert.ok(!/chrom/i.test(msg.extDesc.message));
    assert.ok(!/chrom/i.test(msg.extName.message));
  }
  const zh = buildStoreLocaleMessages('edge', 'zh_CN').extDesc.message;
  const en = buildStoreLocaleMessages('edge', 'en_US').extDesc.message;
  assert.notEqual(zh, en, 'zh_CN and en_US descriptions are localized separately');
  assert.ok(/[\u4e00-\u9fa5]/.test(zh), 'zh_CN description in Chinese');
  assert.ok(!/[\u4e00-\u9fa5]/.test(en), 'en_US description in English');
  assert.equal(Object.keys(STORE_LOCALE_COPY.edge).sort().join(','), 'en_US,zh_CN');
});

test('store: Chrome 包描述不提 Edge，manifest 去除 key 并使用 __MSG_extDesc__', () => {
  for (const locale of ['zh_CN', 'en_US']) {
    const msg = buildStoreLocaleMessages('chrome', locale);
    assert.ok(!/\bedge\b/i.test(msg.extDesc.message));
    assert.ok(checkStoreDescriptionSafety('chrome', msg.extDesc.message).ok);
  }
  const man = sanitizeStoreManifest({ name: 'SteamPlus', key: 'abc123', description: 'Chrome and Edge' });
  assert.ok(!('key' in man));
  assert.equal(man.description, '__MSG_extDesc__');
});

test('store: 源默认 _locales 不再硬编码 Chrome 与 Edge 双浏览器文案', () => {
  for (const loc of ['zh_CN', 'en_US']) {
    const src = JSON.parse(fs.readFileSync(path.join(root, 'apps/extension/public/_locales', loc, 'messages.json'), 'utf8'));
    assert.ok(src.extDesc && src.extDesc.message);
    assert.ok(!/chrom/i.test(src.extDesc.message), loc + ' source extDesc must not mention Chrome');
  }
});
