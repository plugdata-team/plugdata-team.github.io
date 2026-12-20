// Sparse checkout of the object documentation in the plugdata repository; delete .plugdata to update
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const git = (...args) => execFileSync('git', args, { stdio: 'inherit' });

if (!existsSync('.plugdata')) {
  git('clone', '--depth=1', '--branch=develop', '--filter=blob:none', '--sparse', 'https://github.com/plugdata-team/plugdata.git', '.plugdata');
  git('-C', '.plugdata', 'sparse-checkout', 'set', 'Resources/Documentation');
}
