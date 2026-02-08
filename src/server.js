import http from 'node:http';

// função de callback para lidar com as requisições e respostas do servidor

function listener(req, res) {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello, World!');
}

const server = http.createServer(listener);

server.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});