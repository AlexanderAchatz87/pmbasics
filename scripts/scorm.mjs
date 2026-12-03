// Packt den Build aus dist-scorm/ als SCORM-1.2-Paket (ZIP) für Moodle & Co.
// Aufruf über: npm run scorm  →  release/pmbasics-scorm-<version>.zip
import { readdirSync, readFileSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { zipSync } from 'fflate';

const wurzel = new URL('..', import.meta.url).pathname;
const quelle = join(wurzel, 'dist-scorm');
const ziel = join(wurzel, 'release');
const { version } = JSON.parse(readFileSync(join(wurzel, 'package.json'), 'utf8'));
const TITEL = 'Grundlagen des Projektmanagements – PM Basics';

function dateien(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? dateien(p) : [p];
  });
}

const liste = dateien(quelle).map((p) => relative(quelle, p).split(sep).join('/'));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const manifest = `<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="pmbasics-${version}" version="${version}"
  xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd http://www.imsglobal.org/xsd/imsmd_rootv1p2p1 imsmd_rootv1p2p1.xsd http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>1.2</schemaversion>
  </metadata>
  <organizations default="pmbasics-org">
    <organization identifier="pmbasics-org">
      <title>${esc(TITEL)}</title>
      <item identifier="pmbasics-kurs" identifierref="pmbasics-res" isvisible="true">
        <title>${esc(TITEL)}</title>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="pmbasics-res" type="webcontent" adlcp:scormtype="sco" href="index.html">
${liste.map((f) => `      <file href="${esc(f)}"/>`).join('\n')}
    </resource>
  </resources>
</manifest>
`;

const inhalt = { 'imsmanifest.xml': new TextEncoder().encode(manifest) };
for (const f of liste) inhalt[f] = readFileSync(join(quelle, f));
mkdirSync(ziel, { recursive: true });
const datei = join(ziel, `pmbasics-scorm-${version}.zip`);
writeFileSync(datei, zipSync(inhalt, { level: 9 }));
console.log(`SCORM-Paket erstellt: ${relative(wurzel, datei)} (${liste.length + 1} Dateien)`);
