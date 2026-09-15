import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { buildPierreManifest, ALL_THEME_PACKS } from '../src/icon-engine/manifest-builder';

const root = process.cwd();
const load = (tier: string) => buildPierreManifest(resolve(root, `src/data/pierre/icons/theme-${tier}.json`));

test('Pierre preserves dark and light mappings and provides every referenced asset', () => {
  for (const [pack, tier] of [['pierre', 'complete'], ['pierre-standard', 'default'], ['pierre-minimal', 'minimal']] as const) {
    assert.ok(ALL_THEME_PACKS.includes(pack));
    const { manifest, iconSources } = load(tier);
    assert.ok(manifest.light);
    for (const mode of [manifest, manifest.light!]) {
      for (const key of ['file', 'folder', 'folderExpanded'] as const) {
        assert.ok(manifest.iconDefinitions?.[mode[key]!], `${tier}: missing ${key}`);
      }
      for (const map of [mode.fileNames, mode.fileExtensions, mode.folderNames, mode.folderNamesExpanded]) {
        for (const id of Object.values(map ?? {})) assert.ok(manifest.iconDefinitions?.[id], `${tier}: missing ${id}`);
      }
    }
    for (const [name, path] of iconSources) {
      assert.ok(existsSync(path), `${tier}: ${path}`);
      const svg = readFileSync(path, 'utf8');
      assert.match(svg, /<svg/);
      assert.ok(!svg.includes('currentColor'), `${name} must work as an external image`);
    }
  }
});

test('the three requested file icons resolve to separate colored light and dark SVGs', () => {
  const { manifest, iconSources } = load('complete');
  for (const [extension, expected] of [['md', 'lang-markdown'], ['html', 'lang-html-duo'], ['json', 'braces']]) {
    assert.equal(manifest.fileExtensions?.[extension], expected);
    assert.equal(manifest.light?.fileExtensions?.[extension], expected + '_light');
    const darkPath = manifest.iconDefinitions![expected].iconPath.split('/').at(-1)!;
    const lightPath = manifest.iconDefinitions![expected + '_light'].iconPath.split('/').at(-1)!;
    assert.notEqual(darkPath, lightPath);
    assert.notEqual(readFileSync(iconSources.get(darkPath)!, 'utf8'), readFileSync(iconSources.get(lightPath)!, 'utf8'));
  }
});

test('MIT notice ships unchanged with the distributable', () => {
  assert.equal(readFileSync(resolve(root, 'public/licenses/pierre-icons-MIT.txt'), 'utf8'), readFileSync(resolve(root, 'src/data/pierre/LICENSE.md'), 'utf8'));
});
