// Prints the saved enquiries. A temporary helper until the admin panel is built.
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { openDatabase } from './db.js';
import { enquiryKinds, referenceFor } from './enquiries.js';

const envFile = fileURLToPath(new URL('../.env', import.meta.url));
if (existsSync(envFile)) process.loadEnvFile(envFile);

if (!process.env.DATABASE_URL) {
  // The local database can be opened by one program at a time.
  const running = await fetch(`http://localhost:${process.env.PORT || 5000}/api/health`).then(() => true, () => false);
  if (running) {
    console.log('Stop the running app first (Ctrl + C), then run this command again.');
    process.exit(1);
  }
}

const db = await openDatabase();
const show = async (title, { table, prefix }, columns) => {
  const { rows } = await db.query(`SELECT * FROM ${table} ORDER BY id DESC LIMIT 50`);
  console.log(`\n${title}: ${rows.length === 0 ? 'none yet' : `latest ${rows.length}`}`);
  if (rows.length > 0) console.table(rows.map((row) => ({
    Reference: referenceFor(prefix, row.id),
    ...columns(row),
    Mobile: row.mobile_no,
    District: row.district,
    State: row.state,
    Date: new Date(row.created_at).toLocaleString('en-IN'),
  })));
};

await show('Franchise enquiries', enquiryKinds.franchise, (row) => ({ Center: row.center_name, Director: row.director_name }));
await show('Student enquiries', enquiryKinds.student, (row) => ({ Name: row.student_name, Course: row.course, Query: row.message }));
await db.close();
