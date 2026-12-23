// The SAA-shaped taxonomy fixture (tests/fixtures/taxonomy.yaml) as a Taxonomy object, for the generic logic tests
// that were written against 4 domains / 14 tasks. The app's own bank/taxonomy.yaml (SAP-C03) is covered by sap.test.ts.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { DEFAULT_RUBRIC } from '../../shared/timing.ts';
import type { Taxonomy } from '../../shared/types.ts';

const FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'fixtures', 'taxonomy.yaml');

export function fixtureTaxonomy(): Taxonomy {
  const raw = YAML.parse(fs.readFileSync(FILE, 'utf8')) as Taxonomy;
  return { ...raw, timing: { ...DEFAULT_RUBRIC, ...(raw.timing ?? {}) }, services: raw.services ?? {}, features: raw.features ?? {}, tasks: raw.tasks ?? [], keywords: raw.keywords ?? {} };
}
