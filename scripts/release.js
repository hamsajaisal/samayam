// Publish a new version to GitHub so that installed copies can update themselves.
//
//   1. Change "version" in package.json (e.g. 1.5.0 -> 1.5.1)
//   2. Write that version's changes in docs/WHATS_NEW.md under "## X.Y.Z",
//      with a "### മലയാളം" and a "### English" part (the app shows the part
//      for its language, after the update and in Settings)
//   3. npm run release
//      (or: npm run release -- notes.md, to use your own notes file instead)
//
// This runs the tests, builds the Setup and Portable .exe files, and creates the
// GitHub release vX.Y.Z with the files the in-app updater needs:
//   Samayam-Setup-X.Y.Z.exe, its .blockmap, latest.yml, Samayam-Portable-X.Y.Z.exe
// Needs the GitHub CLI (gh) logged in.
'use strict';
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const { version } = require(path.join(root, 'package.json'));
const run = (cmd) => execSync(cmd, { cwd: root, stdio: 'inherit' });

let notes = process.argv[2];
if (notes && !fs.existsSync(notes)) {
  console.error('Notes file not found: ' + notes);
  process.exit(1);
}
if (!notes) {
  const MD = require(path.join(root, 'src', 'md.js'));
  const section = MD.versionSection(fs.readFileSync(path.join(root, 'docs', 'WHATS_NEW.md'), 'utf8'), version);
  if (!section) {
    console.error(`docs/WHATS_NEW.md has no "## ${version}" section. Write the changes there first.`);
    process.exit(1);
  }
  notes = path.join(require('os').tmpdir(), `samayam-notes-${version}.md`);
  fs.writeFileSync(notes, `${section}

### Download – ഡൗൺലോഡ്

- \`Samayam-Setup-${version}.exe\` – installer (Start menu and desktop shortcut)
- \`Samayam-Portable-${version}.exe\` – runs without installing

Already have Samayam 1.5 or later? Use Settings → Updates in the app. The files are not code-signed, so Windows SmartScreen may warn the first time: choose **More info → Run anyway**.
`, 'utf8');
}
const tag = 'v' + version;
try {
  execSync(`gh release view ${tag}`, { cwd: root, stdio: 'ignore' });
  console.error(`Release ${tag} already exists. Raise "version" in package.json first.`);
  process.exit(1);
} catch { /* not published yet - good */ }

run('npm test');
fs.rmSync(path.join(root, 'dist'), { recursive: true, force: true });
run('npm run dist');

const files = [
  `dist/Samayam-Setup-${version}.exe`,
  `dist/Samayam-Setup-${version}.exe.blockmap`,
  'dist/latest.yml',
  `dist/Samayam-Portable-${version}.exe`
];
for (const f of files) if (!fs.existsSync(path.join(root, f))) throw new Error('Missing build file: ' + f);

run(`gh release create ${tag} ${files.map((f) => `"${f}"`).join(' ')} --title "Samayam ${version}" --notes-file "${notes}"`);
console.log(`\nPublished ${tag}. Installed copies will offer this update.`);
