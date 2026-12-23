import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';
import { openDatabase } from './db.js';

const envFile = fileURLToPath(new URL('../.env', import.meta.url));
if (existsSync(envFile)) process.loadEnvFile(envFile);

const port = Number(process.env.PORT) || 5000;
const db = await openDatabase();
const server = createApp(db).listen(port, (error) => {
  if (error) {
    console.error(`Server could not start on port ${port}: ${error.message}`);
    process.exit(1);
  }
  console.log(`AICSM server running on http://localhost:${port}`);
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => {
    server.closeAllConnections();
    server.close(async () => {
      await db.close();
      process.exit(0);
    });
  });
}
