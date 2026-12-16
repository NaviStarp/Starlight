import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const REPO = 'NaviStarp/II_2';
const ROOT_DIR = process.cwd();
const VAULT_DIR = path.join(ROOT_DIR, 'vault');
const WITH_PDFS = process.argv.includes('--with-pdfs');

function run(cmd, args, cwd = ROOT_DIR) {
  execFileSync(cmd, args, { cwd, stdio: 'inherit' });
}

function ensureObsidianConfig() {
  const obsidianDir = path.join(VAULT_DIR, '.obsidian');
  const appJsonPath = path.join(obsidianDir, 'app.json');
  fs.mkdirSync(obsidianDir, { recursive: true });
  if (!fs.existsSync(appJsonPath)) {
    fs.writeFileSync(
      appJsonPath,
      JSON.stringify(
        {
          newLinkFormat: 'shortest',
          useMarkdownLinks: false,
        },
        null,
        2,
      ) + '\n',
      'utf8',
    );
    console.log('Created vault/.obsidian/app.json');
  }
}

function countFiles(dir) {
  let md = 0;
  let pdf = 0;
  const stack = [dir];
  while (stack.length > 0) {
    const current = stack.pop();
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      if (entry.name === '.git' || entry.name === '.obsidian') continue;
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        stack.push(fullPath);
      } else if (entry.name.endsWith('.md')) {
        md++;
      } else if (entry.name.endsWith('.pdf')) {
        pdf++;
      }
    }
  }
  return { md, pdf };
}

function syncVault() {
  const hasGit = fs.existsSync(path.join(VAULT_DIR, '.git'));

  if (!hasGit) {
    if (fs.existsSync(VAULT_DIR)) {
      fs.rmSync(VAULT_DIR, { recursive: true, force: true });
    }
    console.log(`Cloning ${REPO} into ./vault (${WITH_PDFS ? 'full' : 'sparse, excluding PDFs'})...`);
    if (WITH_PDFS) {
      run('gh', ['repo', 'clone', REPO, VAULT_DIR, '--', '--depth', '1']);
    } else {
      run('gh', [
        'repo',
        'clone',
        REPO,
        VAULT_DIR,
        '--',
        '--depth',
        '1',
        '--filter=blob:none',
        '--no-checkout',
      ]);
      run('git', ['-C', VAULT_DIR, 'sparse-checkout', 'init', '--no-cone']);
      run('git', ['-C', VAULT_DIR, 'sparse-checkout', 'set', '--no-cone', '/*', '!/*.pdf', '!**/*.pdf']);
      run('git', ['-C', VAULT_DIR, 'checkout']);
    }
  } else {
    console.log('Updating existing ./vault...');
    if (WITH_PDFS) {
      try {
        run('git', ['-C', VAULT_DIR, 'sparse-checkout', 'disable']);
      } catch {
        // Not using sparse-checkout
      }
    }
    run('git', ['-C', VAULT_DIR, 'pull', '--ff-only']);
  }

  ensureObsidianConfig();
  const { md, pdf } = countFiles(VAULT_DIR);
  console.log(`Vault synced: ${md} Markdown notes, ${pdf} PDF files.`);
}

syncVault();
