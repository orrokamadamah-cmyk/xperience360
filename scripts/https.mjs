import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { networkInterfaces, tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'vite';

const addresses = Object.values(networkInterfaces()).flat()
  .filter(net => net && net.family === 'IPv4' && !net.internal)
  .map(net => net.address);
const hosts = [...new Set(['localhost', '127.0.0.1', ...addresses])];
const temp = mkdtempSync(join(tmpdir(), 'xperience360-https-'));
const cert = join(temp, 'tour.pem');
const key = join(temp, 'tour-key.pem');

let server;
try {
  execFileSync('mkcert', ['-cert-file', cert, '-key-file', key, ...hosts], {stdio: 'inherit'});
  const https = {cert: readFileSync(cert), key: readFileSync(key)};
  const ca = execFileSync('mkcert', ['-CAROOT'], {encoding: 'utf8'}).trim();
  server = await createServer({server: {host: '0.0.0.0', port: 49789, https}});
  await server.listen();
  server.printUrls();
  console.log('Phone: join the same Wi-Fi, open the Network HTTPS URL, then tap Use motion.');
  console.log('For first-time phone trust, install this public certificate:', join(ca, 'rootCA.pem'));
} catch (error) {
  await server?.close();
  console.error(error.code === 'ENOENT' ? 'Install mkcert (on macOS: brew install mkcert), then run npm run https again.' : error.message);
  process.exitCode = 1;
} finally {
  rmSync(temp, {recursive: true, force: true});
}
