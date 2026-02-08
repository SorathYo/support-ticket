import http from 'node:http';

import { jsonHandler } from './middleware/jsonHandler.js';
import { routeHandler } from './middleware/routeHandler.js';

// função de callback para lidar com as requisições e respostas do servidor

async function listener(req, res) {
    await jsonHandler(req, res)
    routeHandler(req, res);
}

const server = http.createServer(listener);

server.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});