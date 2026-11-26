// Entrada do Cloudflare Workers. Os arquivos de public/ são servidos pelo binding de
// assets (wrangler.toml) antes de chegar aqui; o resto vai para a API.
import CURIOSIDADES from './data/curiosidades.json';
import { createApp } from './app.js';

const handle = createApp(CURIOSIDADES);

export default {
  fetch: (request) => handle(request)
};
