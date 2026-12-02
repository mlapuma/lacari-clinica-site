#!/usr/bin/env bash
# Run from repository root: bash scripts/vendor-poppins.sh <exact-version>
set -euo pipefail
version="${1:-}"
[[ "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || { echo "Informe uma versão exata de @fontsource/poppins."; exit 1; }
[[ -f index.html && -d assets/css ]] || { echo "Execute na raiz do site."; exit 1; }
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
npm pack "@fontsource/poppins@$version" --pack-destination "$tmp" --silent
tar -xzf "$tmp"/*.tgz -C "$tmp"
node --input-type=module - "$tmp/package" <<'NODE'
import fs from 'node:fs';
import path from 'node:path';
const pkg = process.argv[2];
const weights = [400,500,600,700];
const css = weights.map(w => fs.readFileSync(path.join(pkg, w+'.css'),'utf8')).join('\n');
const files = [...new Set([...css.matchAll(/url\(['"]?\.\/files\/([^'")]+)['"]?\)/g)].map(m=>m[1]))];
if (!files.length || !files.some(f=>f.endsWith('.woff2'))) throw Error('Fontes não encontradas');
for (const f of files) {
  if (!/^[a-zA-Z0-9._-]+$/.test(f) || !fs.existsSync(path.join(pkg,'files',f))) throw Error('Arquivo inválido: '+f);
}
const license = ['LICENSE','LICENSE.txt','OFL.txt'].find(f=>fs.existsSync(path.join(pkg,f)));
if (!license) throw Error('Licença não encontrada');
fs.mkdirSync('assets/fonts/files',{recursive:true});
for (const f of files) fs.copyFileSync(path.join(pkg,'files',f),path.join('assets/fonts/files',f));
fs.copyFileSync(path.join(pkg,license),'assets/fonts/LICENSE.txt');
fs.writeFileSync('assets/fonts/poppins.css',css);
console.log('Fontes preparadas. Revise assets/fonts e substitua os links externos somente após testar.');
NODE
