import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Router } from 'express';

const file = fileURLToPath(new URL('../centers.csv', import.meta.url));
const columns = ['code', 'name', 'city', 'state'];
const LIMIT = 100;

// Reads one CSV line. A value with a comma inside is written in "double quotes".
const readLine = (line) =>
  [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map(([, quoted, plain]) => (quoted?.replaceAll('""', '"') ?? plain).trim());

export function readCenters(csv) {
  const [header, ...lines] = csv.replace(/^\uFEFF/, '').split(/\r?\n/).filter((line) => line.trim());
  const names = readLine(header).map((name) => name.toLowerCase());
  const missing = columns.filter((column) => !names.includes(column));
  if (missing.length) throw new Error(`centers.csv has no column: ${missing.join(', ')}`);
  return lines.map((line) => {
    const values = readLine(line);
    return Object.fromEntries(columns.map((column) => [column, values[names.indexOf(column)] ?? '']));
  });
}

// To update the list, replace server/centers.csv and start the server again. Other columns are ignored.
export function centerRoutes(centers = readCenters(readFileSync(file, 'utf8'))) {
  const router = Router();
  router.get('/', (req, res) => {
    const state = String(req.query.state ?? '').toLowerCase();
    const words = String(req.query.q ?? '').toLowerCase().slice(0, 100).split(/\s+/).filter(Boolean);
    const found = centers.filter((center) => {
      const text = `${center.name} ${center.city} ${center.code}`.toLowerCase();
      return (!state || center.state.toLowerCase() === state) && words.every((word) => text.includes(word));
    });
    res.json({ total: found.length, centers: found.slice(0, LIMIT) });
  });
  return router;
}
