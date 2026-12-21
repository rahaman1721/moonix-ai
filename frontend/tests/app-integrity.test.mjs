import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

describe('Moonix AI Next.js app & API route integrity', () => {
  it('contains core App Router pages and API route handlers', () => {
    const required = [
      'src/app/layout.tsx',
      'src/app/page.tsx',
      'src/app/api/scan/route.ts',
      'src/app/api/stream/route.ts',
      'src/app/api/patch/deploy/route.ts',
    ];
    for (const rel of required) {
      assert.equal(fs.existsSync(path.join(root, rel)), true, `Missing required file: ${rel}`);
    }
  });

  it('contains zero hardcoded token/secret patterns inside src', () => {
    const srcDir = path.join(root, 'src');
    const files = fs.readdirSync(srcDir, { recursive: true });
    for (const rel of files) {
      const full = path.join(srcDir, String(rel));
      if (!fs.statSync(full).isFile()) continue;
      const body = fs.readFileSync(full, 'utf8');
      assert.equal(/AIza[0-9A-Za-z_-]{35}/.test(body), false, `Secret pattern in ${rel}`);
      assert.equal(/ghp_[0-9A-Za-z]{36}/.test(body), false, `GitHub PAT in ${rel}`);
    }
  });
});
