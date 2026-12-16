import { readFileSync } from 'node:fs';

// The site's version comes from package.json. Builds from any branch other than main also show
// the branch and commit, so the dev site is easy to tell apart from the live one.
const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));
const branch = process.env.VERCEL_GIT_COMMIT_REF || '';
const commit = (process.env.VERCEL_GIT_COMMIT_SHA || '').slice(0, 7);
const build = branch && branch !== 'main' ? `${branch}${commit ? ` ${commit}` : ''}` : '';

export default {
  output: 'export',
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_VERSION: version, NEXT_PUBLIC_BUILD: build },
};
