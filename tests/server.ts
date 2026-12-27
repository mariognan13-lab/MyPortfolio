import type { FullConfig } from '@playwright/test';
import { createServer } from 'vite';

// Own the server in-process so teardown also works on Windows without taskkill.
export default async function startServer(config: FullConfig) {
  const { hostname, port } = new URL(config.projects[0].use.baseURL!);
  const server = await createServer({
    server: { host: hostname, port: Number(port), strictPort: true, hmr: false, watch: null },
  });
  await server.listen();
  return () => server.close();
}
